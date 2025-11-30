import { Trash2, Mail, User } from "lucide-react";
import { useState, useEffect } from "react";
import API from "../../api/api";

function Users() {
  const [users, setUsers] = useState([]);

  const fetchUser = async () => {
    try {
      const res = await API.get("/admin/users");
      setUsers(res.data.users);
    } catch (error) {
      console.log(error);
    }
  };

  const handledelete = async (id) => {
    try {
      await API.delete(`/admin/users/${id}`);
      console.log("user deleted");
    } catch (error) {
      console.log(error);
    }
    fetchUser();
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Users</h2>
          <p className="text-gray-600 mt-2">Manage all users</p>
        </div>

        {/* Users Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user._id}
              className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group"
            >
              {/* Header Background */}
              <div className="h-20 bg-gradient-to-r from-indigo-500 to-purple-500" />

              {/* Content */}
              <div className="px-6 pb-6">
                {/* Avatar & Name */}
                <div className="flex items-start gap-4 -mt-10 mb-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center border-4 border-white shadow-md">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                      {user.name}
                    </h3>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-2 mb-6 text-gray-600">
                  <Mail className="w-4 h-4 text-indigo-600" />
                  <p className="text-sm">{user.email}</p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handledelete(user._id)}
                  className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 px-4 py-2.5 rounded-lg font-semibold transition-all duration-300 border border-red-200 hover:border-red-300"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete User
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {users.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg font-medium">No users found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Users;
