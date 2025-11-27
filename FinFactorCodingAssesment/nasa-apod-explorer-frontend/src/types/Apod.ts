export interface ApodData {
  date: string;
  explanation: string;
  hdurl?: string;
  media_type: 'image' | 'video';
  service_version?: string;
  title: string;
  url: string;
  copyright?: string;
  thumbnail_url?: string;
  apod_site?: string;
  code?: number;
  msg?: string;
}

export interface ApodError {
  code: number;
  msg: string;
  service_version: string;
}
