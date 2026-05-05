export type TeacherProfile = {
  slug: string;
  name: string;
  employeeId: string;
  department: string;
  subject: string;
  classSections: string[];
  classTeacherOf: string;
  status: string;
  employmentType: string;
  qualification: string;
  experience: string;
  phone: string;
  email: string;
  address: string;
  joiningDate: string;
  attendance: string;
  performance: string;
  payrollStatus: string;
  documentStatus: string;
  emergencyContact: string;
  bloodGroup: string;
  weeklyPeriods: string;
};

export const teacherProfiles: TeacherProfile[] = [
  {
    slug: "anita-sharma",
    name: "Anita Sharma",
    employeeId: "TCH-1001",
    department: "Mathematics",
    subject: "Mathematics",
    classSections: ["Class 10-A", "Class 10-B"],
    classTeacherOf: "Class 10-A",
    status: "Active",
    employmentType: "Full-time",
    qualification: "M.Sc Mathematics",
    experience: "12 years",
    phone: "+91 98765 41001",
    email: "anita.sharma@schoolsphere.edu",
    address: "Indira Nagar, Bengaluru",
    joiningDate: "2014-06-12",
    attendance: "98%",
    performance: "4.8 / 5",
    payrollStatus: "Processed",
    documentStatus: "Complete",
    emergencyContact: "Raj Sharma, +91 98765 42001",
    bloodGroup: "B+",
    weeklyPeriods: "28",
  },
  {
    slug: "rahul-mehta",
    name: "Rahul Mehta",
    employeeId: "TCH-1002",
    department: "Science",
    subject: "Physics",
    classSections: ["Class 9-A", "Class 9-B"],
    classTeacherOf: "Class 9-B",
    status: "Active",
    employmentType: "Full-time",
    qualification: "M.Sc Physics",
    experience: "9 years",
    phone: "+91 98765 41002",
    email: "rahul.mehta@schoolsphere.edu",
    address: "Koregaon Park, Pune",
    joiningDate: "2017-04-03",
    attendance: "91%",
    performance: "4.4 / 5",
    payrollStatus: "Processed",
    documentStatus: "Expiring",
    emergencyContact: "Kavita Mehta, +91 98765 42002",
    bloodGroup: "O+",
    weeklyPeriods: "31",
  },
  {
    slug: "priya-nair",
    name: "Priya Nair",
    employeeId: "TCH-1003",
    department: "English",
    subject: "English Literature",
    classSections: ["Class 8-C"],
    classTeacherOf: "Class 8-C",
    status: "On Leave",
    employmentType: "Contract",
    qualification: "M.A English",
    experience: "6 years",
    phone: "+91 98765 41003",
    email: "priya.nair@schoolsphere.edu",
    address: "Vyttila, Kochi",
    joiningDate: "2020-07-15",
    attendance: "89%",
    performance: "4.7 / 5",
    payrollStatus: "Pending Review",
    documentStatus: "Pending",
    emergencyContact: "Suresh Nair, +91 98765 42003",
    bloodGroup: "A+",
    weeklyPeriods: "22",
  },
  {
    slug: "imran-khan",
    name: "Imran Khan",
    employeeId: "TCH-1004",
    department: "Computer Science",
    subject: "Programming",
    classSections: ["Class 11-A", "Class 12-A"],
    classTeacherOf: "Class 11-A",
    status: "Active",
    employmentType: "Full-time",
    qualification: "M.Tech Computer Science",
    experience: "8 years",
    phone: "+91 98765 41004",
    email: "imran.khan@schoolsphere.edu",
    address: "Salt Lake, Kolkata",
    joiningDate: "2018-06-20",
    attendance: "97%",
    performance: "4.6 / 5",
    payrollStatus: "Processed",
    documentStatus: "Complete",
    emergencyContact: "Sara Khan, +91 98765 42004",
    bloodGroup: "AB+",
    weeklyPeriods: "25",
  },
];

export function getTeacherProfile(slug: string) {
  return teacherProfiles.find((teacher) => teacher.slug === slug);
}

export function getTeacherSlugByName(name: string) {
  return teacherProfiles.find((teacher) => teacher.name === name)?.slug;
}
