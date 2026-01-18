import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowUpRight } from "lucide-react";
const roleNames: Record<number, string> = {
  0: "🎓 Welcome, University Admin",
  1: "🏫 Hello, Institution Admin",
  2: "📘 Hello, Teacher",
  3: "🎯 Welcome, Student",
};

type Action = {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
};

const roleActions: Record<number, Action[]> = {
  0: [
    {
      title: "Create Institution",
      description:
        "As an Institution Admin, you are responsible for building your institution’s team. Begin by creating teacher and student accounts. Teachers will help you deliver your courses, and students will enroll in them. You can assign roles and manage access from this panel. Start here to establish your learning community.",
      buttonText: "Create Institution",
      buttonLink: "/create-institution",
    },
    {
      title: "View All Institutions",
      description:
        "Easily view, manage, and track all institutions. This includes teachers who create and manage courses, and students who enroll and participate in them. Use this section to monitor activity, update institution details, or troubleshoot access issues.",
      buttonText: "Your Institutions",
      buttonLink: "/All-institutions",
    },
    {
      title: "Feedback",
      description:
        "Gather insights from your users to improve your institution's offerings. Use this section to view feedback from students and teachers, helping you understand their needs and enhance the learning experience. Regularly reviewing feedback can lead to actionable improvements.",
      buttonText: "Check Feedback",
      buttonLink: "/uni-admin/my-feedbacks",
    },
    {
      title: "Reports",
      description:
        "Generate detailed reports on user activity, course enrollments, and feedback. These insights help you make informed decisions about course offerings, resource allocation, and institutional improvements. Use the data to identify trends and areas for growth.",
      buttonText: "See Reports",
      buttonLink: "/reports",
    },
  ],
  1: [
    {
      title: "Create Teacher/Student",
      description:
        "As an Institution Admin, you are responsible for building your institution’s team. Begin by creating teacher and student accounts. Teachers will help you deliver your courses, and students will enroll in them. You can assign roles and manage access from this panel. Start here to establish your learning community.",
      buttonText: "Create User",
      buttonLink: "/register",
    },
    {
      title: "My Users",
      description:
        "Easily view, manage, and track all users in your institution. This includes teachers who create and manage courses, and students who enroll and participate in them. Use this section to monitor activity, update user details, or troubleshoot access issues.",
      buttonText: "View Users",
      buttonLink: "/my-users",
    },
    {
      title: "Update Institution",
      description:
        "Keep your institution's profile up to date with accurate information. Update the name, description, contact details, or branding elements like logo and color scheme. This ensures consistency across your internal tools and helps users recognize and trust your institution.",
      buttonText: "Update Institution",
      buttonLink: "/inst-admin/edit-institution/1",
    },
    {
      title: "Feedback",
      description:
        "Gather insights from your users to improve your institution's offerings. Use this section to view feedback from students and teachers, helping you understand their needs and enhance the learning experience. Regularly reviewing feedback can lead to actionable improvements.",
      buttonText: "Check/Create Feedback",
      buttonLink: "/inst-admin/my-feedbacks",
    },
    {
      title: "Reports",
      description:
        "Generate detailed reports on user activity, course enrollments, and feedback. These insights help you make informed decisions about course offerings, resource allocation, and institutional improvements. Use the data to identify trends and areas for growth.",
      buttonText: "See Reports",
      buttonLink: "/inst-admin/report",
    },
  ],

  2: [
    {
      title: "Create Course",
      description:
        "As a Teacher, you can create and manage your own courses. Use the course builder to add content, set prerequisites, and define learning objectives. This is your space to design engaging learning experiences for your students.",
      buttonText: "Create Your Course",
      buttonLink: "/create-course",
    },
    {
      title: "Your Courses",
      description:
        "View and manage the courses you have created. This section allows you to edit course details, track student enrollments, and monitor progress. Keep your courses updated to ensure they meet the needs of your students.",
      buttonText: "View Your Courses",
      buttonLink: "/teacher/my-courses",
    },
    {
      title: "Assign Students",
      description:
        "Assign students to your courses to manage enrollments effectively. You can select students from your institution and assign them to specific courses. This helps you track their progress and ensure they have access to the right learning materials.",
      buttonText: "Assign Your Students",
      buttonLink: "/assign-course",
    },
    {
      title: "Track Student Progress",
      description:
        "Monitor the progress of your students in the courses you teach. This section provides insights into student performance, engagement levels, and completion rates. Use this data to identify students who may need additional support or resources.",
      buttonText: "Track Progress",
      buttonLink: "/track-progress",
    },
    {
      title: "Feedback",
      description:
        "Gather insights from your students to improve your institution's offerings. Use this section to view feedback from students and teachers, helping you understand their needs and enhance the learning experience. Regularly reviewing feedback can lead to actionable improvements.",
      buttonText: "Check/Create Feedback",
      buttonLink: "/create-feedback",
    },
  ],
  3: [
    {
      title: "Course List",
      description:
        "As a Student, you can browse and enroll in courses offered by your institution. This section provides a list of available courses, allowing you to explore different subjects and learning opportunities.",
      buttonText: "Check Enrolled Courses",
      buttonLink: "/my-courses",
    },
    {
      title: "Check Your Overall Progress",
      description:
        "Track your learning journey by monitoring your overall progress in the courses you are enrolled in. This section provides insights into your performance, completion rates, and areas where you may need to focus more effort.",
      buttonText: "Check Progress",
      buttonLink: "/my-progress",
    },
    {
      title: "Feedback",
      description:
        "As a student, you can provide feedback on courses and your learning experience. This helps your institution and teachers understand your needs and improve the quality of education offered.",
      buttonText: "Create Feedback",
      buttonLink: "/create-feedback",
    },
  ],
};

export default function GetStarted(props: { roleId?: number }) {
  const navigate = useNavigate();

  const actions =
    props.roleId !== undefined && props.roleId !== null
      ? roleActions[props.roleId]
      : [];

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 space-y-8 flex flex-col items-center text-center">
      <div className="space-y-8 mb-20">
        <div>
          <h1 className="text-7xl font-semibold">Let's get started</h1>
        </div>
        <div>
          <h2 className="text-4xl text-gray-500">
            Welcome to CampusSpace — your central platform for collaborative
            teaching and learning.
          </h2>
        </div>
      </div>
      <div className="space-y-8">
        <div className="text-center space-y-2 mb-20">
          <h2 className="text-3xl font-bold tracking-tight">
            {props.roleId !== null &&
            props.roleId !== undefined &&
            roleNames[props.roleId]
              ? roleNames[props.roleId]
              : "Unknown"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Here are the main things you can do based on your role.
          </p>
        </div>

        <div className="">
          {actions.length > 0 ? (
            actions.map((action, index) => (
              <div
                key={index}
                className="bg-muted/10  px-6 py-8 border border-muted/30"
              >
                <div className="space-y-4 max-w-3xl mx-auto mb-10">
                  <p className="text-2xl font-semibold leading-snug">
                    {action.title}
                  </p>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {action.description}
                  </p>
                  <Button
                    size="lg"
                    className="mt-4 cursor-pointer"
                    onClick={() => navigate(action.buttonLink)}
                  >
                    {action.buttonText}
                    <ArrowUpRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
                <Separator />
              </div>
            ))
          ) : (
            <p className="text-center text-sm text-muted-foreground">
              Unknown role.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
