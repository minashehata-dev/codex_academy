export interface CourseLesson {
  title: string;
  description: string;
}

export interface CourseItem {
  docId: string;
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  time: string;
  lessonsCount: string;
  instructorImage: string;
  color: string;
  value: string;
  lessons: CourseLesson[];
}

export interface SliderBanner {
  docId: string;
  name: string;
  image: string;
  querySearch: string;
}

export interface TrendingItem {
  docId: string;
  name: string;
  value: number;
}

export interface TrackPackage {
  docId: string;
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  instructorImage: string;
  color: string;
  value: string;
}

export interface UserProfileData {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  price: number;
  points: number;
  watchedCount: number;
}
