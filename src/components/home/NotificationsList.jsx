import NotificationBox from "./NotificationBox";

const NotificationsList = () => {
  return (
    <div className="space-y-4 max-h-[820px] w-full max-w-full overflow-hidden hover:overflow-y-auto pr-3 thin-scrollbar pb-7">
      {/* <NotificationBox
        title="Registrations Closing Soon"
        message={
          <>
            Registrations open till <strong>November 22, 2025</strong>. Some
            student travel grants are also available for registered
            participants.
            {" "}
            <a
              href="https://forms.gle/yXV8MNJmeTqr13Hs6"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 underline font-bold"
            >
              Apply here
            </a>
          </>
        }
        bgColor="bg-yellow-50"
      /> */}
      <NotificationBox
        title="Tentative Program Schedule"
        message={
          <>
            Tentative program schedule is now available.{" "}
            <a
              href="https://docs.google.com/spreadsheets/d/1Gks_2rXhL25L8i9UvlmlGgsrd5H_BH57RFZFV-cOLKI/edit?usp=sharing"
              className="text-blue-500 underline font-bold"
              target="_blank"
              rel="noopener noreferrer"
            >
              View the tentative program schedule
            </a>
            .
          </>
        }
        bgColor="bg-indigo-50"
      />
      {/* <NotificationBox
        title="Paper Submissions Open"
        message={
          <>
            <a
              href="https://cmt3.research.microsoft.com/CVIP2025"
              className="text-blue-500 underline font-bold"
              target="_blank"
            >
              Submit your paper here.
            </a>{" "}
            <strong>
              Paper Submission deadline: August 25, 2025 [Round-2].
            </strong>{" "}
            Kindly refer to <em>Call for Papers</em> and{" "}
            <em>Author Guidelines</em> for more details.
          </>
        }
        bgColor="bg-blue-50"
      /> */}
      <NotificationBox
        title="Sponsorship Opportunities"
        message={
          <>
            <strong>CVIP 2025 is now open for sponsorships!</strong> Enhance
            your brand's visibility by joining us as a sponsor. Explore
            exclusive packages and benefits.
          </>
        }
        bgColor="bg-green-50"
      />
      <NotificationBox
        title="Chief Guest"
        message={
          <>
            We are deeply honored to host{" "}
            <a
              href="/cvip2025/key-notes#anil-k-jain"
              className="text-blue-500 underline font-bold"
            >
              Prof. Anil K. Jain
            </a>{" "}
            as the <strong>Chief Guest</strong> for CVIP-2025, to be held at{" "}
            <em>IIT Ropar</em>.
          </>
        }
        bgColor="bg-orange-50"
      />
      <NotificationBox
        title="Co-organizers"
        message={
          <>
            <div className="flex items-center gap-2">
              <img
                src="/cvip2025/co-organizer/tih-logo.png"
                alt="TIH-iHub Dristi Logo"
                className="h-10 w-auto"
              />
              <span>
                We are pleased to announce that the <strong>CVIP 2025</strong>{" "}
                conference will be organized in collaboration with{" "}
                <em>TIH-iHub Dristi, IIT Jodhpur</em>.
              </span>
            </div>
          </>
        }
        bgColor="bg-purple-50"
      />
    </div>
  );
};

export default NotificationsList;
