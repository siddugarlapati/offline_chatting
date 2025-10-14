import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, UserPlus, QrCode } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { userAPI } from '../services/api';
import { useAuthStore } from '../store/authStore';

export default function AddFriend() {
  const [friendCode, setFriendCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleAddFriend = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await userAPI.addFriend(friendCode);
      setSuccess(`${response.data.friend.name} added successfully!`);
      setFriendCode('');
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add friend');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center gap-4">
        <button
          onClick={() => navigate('/')}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700 dark:text-gray-300" />
        </button>
        <h1 className="text-xl font-bold text-gray-800 dark:text-white">Add Friend</h1>
      </div>

      <div className="p-6 max-w-md mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-6"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Your Friend Code
          </h2>
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 rounded-xl text-center">
            <p className="text-3xl font-bold text-white mb-2">{user?.friendCode}</p>
            <p className="text-blue-100 text-sm">Share this code with friends</p>
          </div>

          <button
            onClick={() => setShowQR(!showQR)}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            <QrCode className="w-5 h-5" />
            <span className="font-medium">{showQR ? 'Hide' : 'Show'} QR Code</span>
          </button>

          {showQR && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-4 flex justify-center"
            >
              <div className="bg-white p-4 rounded-xl">
                <QRCodeSVG value={user?.friendCode || ''} size={200} />
              </div>
            </motion.div>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6"
        >
          <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">
            Add Friend by Code
          </h2>

          <form onSubmit={handleAddFriend} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Enter friend code (e.g., SID-ABC123)"
                value={friendCode}
                onChange={(e) => setFriendCode(e.target.value.toUpperCase())}
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            {success && (
              <p className="text-green-500 text-sm">{success}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition disabled:opacity-50"
            >
              <UserPlus className="w-5 h-5" />
              {loading ? 'Adding...' : 'Add Friend'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
