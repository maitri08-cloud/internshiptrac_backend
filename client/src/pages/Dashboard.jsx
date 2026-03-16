import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Dashboard() {

  const navigate = useNavigate();

  const [internships, setInternships] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");

  const token = localStorage.getItem("token");

  useEffect(() => {

    if (!token) {
      navigate("/");
      return;
    }

    fetchInternships();

  }, []);

  const fetchInternships = async () => {
    try {

      const res = await API.get("/internships", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setInternships(res.data);

    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await API.post(
        "/internships",
        { company, role, status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setCompany("");
      setRole("");
      setStatus("Applied");

      fetchInternships();

    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    try {

      await API.delete(`/internships/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      fetchInternships();

    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Internship Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>

      </div>

      {/* Add Internship Card */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">

        <h2 className="text-xl font-semibold mb-4">
          Add Internship
        </h2>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-3">

          <input
            type="text"
            placeholder="Company"
            className="border p-2 rounded"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Role"
            className="border p-2 rounded"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
          />

          <select
            className="border p-2 rounded"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Rejected">Rejected</option>
            <option value="Offer">Offer</option>
          </select>

          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 md:col-span-3"
          >
            Add Internship
          </button>

        </form>

      </div>

      {/* Internship List */}
      <div className="bg-white p-6 rounded-xl shadow">

        <h2 className="text-xl font-semibold mb-4">
          Your Internships
        </h2>

        {internships.length === 0 ? (
          <p>No internships added yet</p>
        ) : (

          <div className="space-y-3">

            {internships.map((internship) => (

              <div
                key={internship._id}
                className="flex justify-between items-center border p-3 rounded"
              >

                <div>
                  <p className="font-semibold">
                    {internship.company}
                  </p>
                  <p className="text-sm text-gray-600">
                    {internship.role}
                  </p>
                </div>

                <div className="flex items-center gap-3">

                  <span className="px-3 py-1 bg-gray-200 rounded text-sm">
                    {internship.status}
                  </span>

                  <button
                    onClick={() => handleDelete(internship._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Dashboard;