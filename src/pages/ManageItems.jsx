import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

const ManageItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    category_id: '1', 
    price: '',
    description: '',
    image: null
  });

  // 1. loadItems is stable due to useCallback
  const loadItems = useCallback(async (isMounted) => {
    try {
      const res = await axios.get('http://localhost/bakery-management-system/api/get_items.php');
      if (isMounted) {
        setItems(res.data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      if (isMounted) setLoading(false);
    }
  }, []);

  // 2. Optimized useEffect to resolve the cascading render error
  useEffect(() => {
    let isMounted = true;
    
    // Wrapping the call in an async function inside the effect
    // satisfies the requirement for asynchronous state updates
    const fetchData = async () => {
      await loadItems(isMounted);
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [loadItems]); 

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: files ? files[0] : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('id', formData.id);
    data.append('name', formData.name);
    data.append('category_id', formData.category_id);
    data.append('price', formData.price);
    data.append('description', formData.description);
    if (formData.image) data.append('image', formData.image);

    const url = formData.id 
      ? 'http://localhost/bakery-management-system/api/update_item.php' 
      : 'http://localhost/bakery-management-system/api/add_item.php';

    try {
      const res = await axios.post(url, data);
      if (res.data.status === "success") {
        setShowModal(false);
        setLoading(true);
        loadItems(true); 
      }
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to save item.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.post('http://localhost/bakery-management-system/api/delete_items.php', { id });
        loadItems(true);
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  return (
    <div className="p-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="fw-bold">Bakery Inventory</h3>
        <button className="btn btn-warning text-white fw-bold shadow-sm" onClick={() => {
          setFormData({id:'', name:'', category_id:'1', price:'', description:'', image:null});
          setShowModal(true);
        }}>
          Add New Item
        </button>
      </div>

      <div className="card shadow-sm border-0 rounded-3">
        <div className="table-responsive">
          <table className="table align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th className="ps-4 py-3">Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Status</th>
                <th className="text-end pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <div className="spinner-border text-warning" role="status"></div>
                  </td>
                </tr>
              ) : items.map(item => (
                <tr key={item.id}>
                  <td className="ps-4">
                    <div className="d-flex align-items-center">
                      <img 
                        src={`http://localhost/bakery-management-system/${item.image_url}`} 
                        alt="" 
                        className="rounded me-3 border" 
                        style={{width: '45px', height: '45px', objectFit: 'cover'}}
                        onError={(e) => { e.target.src = 'https://via.placeholder.com/45'; }}
                      />
                      <span className="fw-bold">{item.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge bg-info-subtle text-info border border-info-subtle px-3">
                      {item.category}
                    </span>
                  </td>
                  <td className="fw-bold">₹{item.price}</td>
                  <td>
                    <span className={`badge ${item.status === 'Active' ? 'bg-success' : 'bg-secondary'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="text-end pe-4">
                    <button className="btn btn-sm btn-outline-primary me-2" onClick={() => {
                      setFormData({
                        id: item.id,
                        name: item.name,
                        category_id: item.category_id || '1',
                        price: item.price,
                        description: item.description,
                        image: null
                      });
                      setShowModal(true);
                    }}>
                      <i className="bi bi-pencil"></i>
                    </button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" style={{background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)'}}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg rounded-4">
              <form onSubmit={handleSubmit}>
                <div className="modal-header border-0 pb-0">
                  <h5 className="fw-bold m-0">{formData.id ? 'Edit Bakery Item' : 'New Bakery Item'}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Item Name</label>
                    <input type="text" name="name" value={formData.name} className="form-control" onChange={handleChange} required />
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label small fw-bold">Category</label>
                      <select name="category_id" value={formData.category_id} className="form-select" onChange={handleChange}>
                        <option value="1">Chocolate Cake</option>
                        <option value="2">Base Cake</option>
                        <option value="3">Flourless Cake</option>
                        <option value="4">Sweet</option>
                      </select>
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label small fw-bold">Price (₹)</label>
                      <input type="number" name="price" value={formData.price} className="form-control" onChange={handleChange} required />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label small fw-bold">Description</label>
                    <textarea name="description" value={formData.description} className="form-control" rows="3" onChange={handleChange}></textarea>
                  </div>
                  
                  <div className="mb-0">
                    <label className="form-label small fw-bold">Upload Image</label>
                    <input type="file" name="image" className="form-control" onChange={handleChange} />
                  </div>
                </div>
                <div className="modal-footer border-0">
                  <button type="button" className="btn btn-light px-4" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-warning text-white fw-bold px-4">Save Product</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageItems;