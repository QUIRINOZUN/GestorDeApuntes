export interface User {
  id           : number;
  
  username     : string;
  email        : string;
  password     : string;
  status       : 'active' | 'pending' | 'denied';
  role         : 'admin' | 'user';
  studentInfo? : {
  fullName?    : string;
  studentId?   : string;
  career?      : string;
  semester?    : string;
  [key         : string]: any;
  };
}