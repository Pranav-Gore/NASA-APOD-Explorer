const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/apod';

export const fetchTodayApod = async () => {
  const response = await fetch(`${API_BASE_URL}/today`);
  if (!response.ok) throw new Error('Failed to fetch today\'s APOD');
  return response.json();
};

export const fetchApodByDate = async (date: string) => {
  const response = await fetch(`${API_BASE_URL}/date?date=${date}`);
  if (!response.ok) throw new Error(`Failed to fetch APOD for date: ${date}`);
  return response.json();
};

export const fetchRecentApods = async (count: number = 10) => {
  const response = await fetch(`${API_BASE_URL}/recent?count=${count}`);
  if (!response.ok) throw new Error('Failed to fetch recent APODs');
  return response.json();
};
