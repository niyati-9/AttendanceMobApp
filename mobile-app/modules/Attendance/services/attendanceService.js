import api from '../../../services/api';

const fetchDashboard = async () => {
  return api.get('/api/dashboard/');
};

const fetchAttendanceList = async (date, classId) => {
  let query = '';
  const params = [];
  if (date) params.push(`date=${encodeURIComponent(date)}`);
  if (classId) params.push(`class_id=${encodeURIComponent(classId)}`);
  if (params.length > 0) query = `?${params.join('&')}`;
  return api.get(`/api/attendance/${query}`);
};

const markAttendance = async ({ studentId, status, notes, date }) => {
  return api.post('/api/attendance/mark/', {
    student_id: studentId,
    status,
    notes,
    date,
  });
};

export default {
  fetchDashboard,
  fetchAttendanceList,
  markAttendance,
};
