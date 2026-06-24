// import React from "react";
import HeroSection from "../../components/HeroSection";

const Registrations = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-1 md:p-12">
      <HeroSection
        key={Math.random()}
        title="Registrations"
        imageUrl="/iitropar-pics/iitropar-pic-7.jpg"
      />

      <div className="bg-white p-6 md:p-10 rounded-xl shadow-lg">
        <ol className="mb-5 font-bold text-gray-700 space-y-2">
          <li>Registration and Camera-ready Submission:</li>
          <li className="ml-6">
            Deadline for Camera-ready Submission:{" "}
            <span className="text-red-600 line-through">November 08, 2025</span>
          </li>
          <li className="ml-6">
            Deadline for Early Bird Registration:{" "}
            <span className="text-red-600 line-through">November 06, 2025</span>
          </li>
          <li className="ml-6">
            Registrations open till November{" "}
            <span className="text-red-600 line-through">
              November 22, 2025{" "}
            </span>
          </li>
        </ol>

        <h2 className="pt-4 text-xl font-bold text-black mb-4">
          Registration Instructions, Follow these steps:
        </h2>
        <ul className="list-disc list-inside px-5 pb-5 space-y-2">
          <li className="ml-2 p-1 text-black">
            Registration fees is to be paid at the following link:{" "}
            <a
              href="https://www.onlinesbi.sbi/sbicollect/icollecthome.htm?corpID=275342"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Payment Link.
            </a>
          </li>
          <li className="ml-2 p-1 text-black">
            Select Category: <b>Educational Institutes</b>
          </li>
          <li className="ml-2 p-1 text-black">
            Filter by State: <b> Punjab </b>
          </li>
          <li className="ml-2 p-1 text-black">
            {" "}
            <b>Search for Educational Institutions: </b> Ropar (Select{" "}
            <b className="text-blue-900">I I T Ropar</b> from search results)
          </li>
          <li className="ml-2 p-1 text-black">
            Select <b>Payment Category: </b>
            <span className="text-red-600">CVIP2025</span> and do mention your{" "}
            <span className="text-red-600">Paper ID</span> in the <b>REMARKS</b>{" "}
            section. Mention "0" if no paper ID.
          </li>
          <li className="ml-2 p-1 text-black">
            After making the payment, remember to{" "}
            <b>save the transaction receipt carefully.</b>
          </li>
          <li className="ml-2 p-1 text-black">
            Once the registration fee is paid, fill in the{" "}
            <a
              href="https://tinyurl.com/cvip2025reg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 underline"
            >
              Registration Form
            </a>{" "}
            and upload the receipt.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-black mb-4">
          Single Conference Registration Includes
        </h3>
        <ul className="list-disc list-inside px-5 pb-5 space-y-2">
          <li className="ml-2 p-1 text-black">
            All CVIP 2025 conference sessions.
          </li>
          <li className="ml-2 p-1 text-black">
            All keynote and invited talks.
          </li>
          <li className="ml-2 p-1 text-black">
            Refreshments and lunch (December 10-13, 2025).
          </li>
          <li className="ml-2 p-1 text-black">Conference dinner.</li>
          <li className="ml-2 p-1 text-black">
            Conference kit containing bag and stationery items.
          </li>
        </ul>

        <h3 className="text-xl font-bold text-black mb-4">
          Please Note the Following Conditions Before Registering
        </h3>
        <ul className="list-disc list-inside px-5 pb-5 text-black space-y-2">
          <li className="ml-2 p-1 text-black">
            Registration form is available at{" "}
            <a
              href="https://tinyurl.com/cvip2025reg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Registration Form.
            </a>
          </li>
          <li className="ml-2 p-1 text-black">
            At least one author for an accepted paper is compulsory to register
            and present the paper to be included in the conference proceedings.
          </li>
          <li className="ml-2 p-1 text-black">
            In case of Student Author, a valid proof of being a student must be
            uploaded during registration.
          </li>
          <li className="ml-2 p-1 text-black">
            In case of IAPR or IUPRAI Members, a valid proof must be uploaded
            during registration.
          </li>
          <li className="ml-2 p-1 text-black">
            An author can present another paper at a reduced fee @ 50% of the
            original registration fee; i.e., the total registration fee will be
            1.5 times the registration fee of one paper. This discount applies
            only for additional papers presented by the same author.
          </li>
          <li className="ml-2 p-1 text-black">
            If the final manuscript in Springer format exceeds 15 pages, an
            additional INR 2400 or USD 30 will be charged for each extra page.
          </li>
          <li className="ml-2 p-1 text-black">
            Onsite registration will be available on the days of the conference
            (December 10-13, 2025) starting from 8:30 A.M. at the conference
            venue.
          </li>
        </ul>

        <div className="flex flex-col gap-5">
          <p className="text-black">
            The registration categories and the corresponding charges are shown
            in the tables below
          </p>
        </div>

        {/* Late Registration Table */}
        <div className="flex flex-col pt-10">
          <h3 className="text-2xl font-bold text-red-600 mb-4 line-through">
            Late Registration (November 07 - 22, 2025)
          </h3>
          <div className="relative mt-3 w-full overflow-x-scroll rounded-lg border border-gray-300 text-black shadow-lg">
            <table className="w-full text-left text-base">
              <thead className="border-b border-gray-300 bg-red-100 text-black">
                <tr>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Category
                  </th>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Membership Type
                  </th>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Indian Delegates
                  </th>
                  <th className="border-gray-300 px-6 py-3 font-bold">
                    Foreign Delegates
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Author Student */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-blue-50"
                    rowSpan={2}
                  >
                    Author: Student
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 10620
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 300</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 11800
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 350</td>
                </tr>

                {/* Author Faculty/Academic */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-yellow-50"
                    rowSpan={2}
                  >
                    Author: Faculty/Academic
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 12980
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 400</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 14160
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 450</td>
                </tr>

                {/* Author Industry/Other Organizations */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-purple-50"
                    rowSpan={2}
                  >
                    Author: Industry/Other Organizations
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 14160
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 450</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 15340
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 500</td>
                </tr>

                {/* Non-Author */}
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4 font-semibold bg-gray-50">
                    Non-Author
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    All Categories
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 7080
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 250</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Early Bird Registration Table */}
        <div className="flex flex-col pb-5 pt-7">
          <h3 className="text-2xl font-bold text-red-600 mb-4 line-through">
            Early Bird Registration (Till November 06, 2025)
          </h3>
          <div className="relative mt-3 w-full overflow-x-scroll rounded-lg border border-gray-300 text-black shadow-lg">
            <table className="w-full text-left text-base">
              <thead className="border-b border-gray-300 bg-green-100 text-black">
                <tr>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Category
                  </th>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Membership Type
                  </th>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Indian Delegates
                  </th>
                  <th className="border-gray-300 px-6 py-3 font-bold">
                    Foreign Delegates
                  </th>
                </tr>
              </thead>
              <tbody>
                {/* Author Student */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-blue-50"
                    rowSpan={2}
                  >
                    Author: Student
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 9440
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 250</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 10620
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 300</td>
                </tr>

                {/* Author Faculty/Academic */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-yellow-50"
                    rowSpan={2}
                  >
                    Author: Faculty/Academic
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 11800
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 350</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 12980
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 400</td>
                </tr>

                {/* Author Industry/Other Organizations */}
                <tr className="border-b border-gray-300">
                  <td
                    className="border-r border-gray-300 px-6 py-4 font-semibold bg-purple-50"
                    rowSpan={2}
                  >
                    Author: Industry/Other Organizations
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 12980
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 400</td>
                </tr>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4">
                    Non IAPR/IUPRAI Member
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 14160
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 450</td>
                </tr>

                {/* Non-Author */}
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4 font-semibold bg-gray-50">
                    Non-Author
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    All Categories
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 5900
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 200</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Additional Charges Table - remains the same */}
        {/* <div className="flex flex-col pt-10">
          <h3 className="text-2xl font-bold text-gray-700 mb-4">
            Additional Information
          </h3>
          <div className="relative mt-3 w-full overflow-x-scroll rounded-lg border border-gray-300 text-black shadow-lg">
            <table className="w-full text-left text-base">
              <thead className="border-b border-gray-300 bg-gray-100 text-black">
                <tr>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Category
                  </th>
                  <th className="border-r border-gray-300 px-6 py-3 font-bold">
                    Indian Delegates
                  </th>
                  <th className="border-gray-300 px-6 py-3 font-bold">
                    Foreign Delegates
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-300">
                  <td className="border-r border-gray-300 px-6 py-4 font-semibold">
                    Onsite Registration (Author/Non-Author)
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 15340
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 500</td>
                </tr>
                <tr>
                  <td className="border-r border-gray-300 px-6 py-4 font-semibold">
                    Charges for Additional Pages (per page)
                  </td>
                  <td className="border-r border-gray-300 px-6 py-4">
                    INR 2400
                  </td>
                  <td className="border-gray-300 px-6 py-4">USD 30</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div> */}

        <div className="mt-8">
          <h3 className="text-xl font-bold text-black mb-4">Notes:</h3>
          <ol className="ml-11 list-decimal pb-3 text-black space-y-3">
            <li className="pb-3 pl-7">
              <strong>18% GST is included</strong> in the registration fee given
              above.
            </li>
            <li className="pb-3 pl-7">
              If the final manuscript in Springer format exceeds 15 pages, the
              additional INR 2400 or USD 30 will be charged for each extra page.
            </li>
            <li className="pb-3 pl-7">
              <strong>USD conversion rate</strong> is considered at INR 87.50
              for the payment of registration fees.
            </li>
            <li className="pb-3 pl-7">
              You must upload the final camera-ready submission before you
              register your paper and pay the registration fee.
            </li>
            <li className="pb-3 pl-7">
              Camera-ready paper submission details can be found at the link
              below: <br />
              <a
                href="/cvip2025/submissions/camera-ready-submissions"
                className="text-blue-600 underline"
                target="_self"
                rel="noopener noreferrer"
              >
                Camera Ready Submission
              </a>
            </li>
            <li className="pb-3 pl-7">
              The final camera-ready manuscript submission deadline is{" "}
              <strong className="line-through">November 08, 2025</strong>.
            </li>
            {/* <li className="pb-3 pl-7">
              For accommodation details, please see the{" "}
              <a
                href="#"
                className="text-blue-600 underline hover:text-blue-800"
              >
                accommodation section
              </a>
              .
            </li> */}
            <li className="pb-3 pl-7">
              Please note that we do not entertain cancellation of
              registrations, and no refunds will be provided.
            </li>
            <li className="pb-3 pl-7">
              Maximum number of pages in a research paper could be 21. Papers
              more than 21 pages need to be appropriately shortened.
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default Registrations;
