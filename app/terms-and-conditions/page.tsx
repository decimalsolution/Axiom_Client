import React from "react";
// import axios from "axios";
import { backendUrl } from "../constants/constants";
import Loading from "../loading";

const page = async () => {
  interface Post {
    tacTitle: string;
    tacData: string;
    updatedAt: string;
  }

  let post: Post[] | null = null;
  try {
    // const response = await axios.get(
    //   `${backendUrl}/api/v1/terms-and-conditions`,
    //   {
    //     headers: {
    //       "Cache-Control": "public, max-age=60", // This sets a 5-minute cache time
    //     },
    //   }
    // );
    // if (response.data.data) {
    //   post = response.data.data;
    // } else {
    //   console.error("Failed to fetch Services data:", response.statusText);
    // }

    const response = await fetch(`${backendUrl}/api/v1/terms-and-conditions`, {
      next: {
        revalidate: 60 * 5,
      },
    });
    if (!response.ok) {
      console.error("Failed to fetch services data:", response.statusText);
    }

    const data = await response.json();
    post = data.data.reverse().slice(0, 3);
    // console.log('terms & cons ===== ', post)
  } catch (error) {
    console.log("Error fetching Services Data:", error);
  }
  if (!post) {
    return <Loading />;
  }

  // Format the updated date
  // const formattedDate = new Date(post[0].updatedAt).toLocaleDateString(
  //   "en-US",
  //   {
  //     year: "numeric",
  //     month: "short",
  //     day: "numeric",
  //   }
  // );

  return (
    <div className="mt-[120px] mb-10 xl:mt-[168px] max-w-[950px] mx-auto px-4">
      <div>
        <h1 className="text-[60px] leading-[80px] xl:text-6xl font-semibold text-[#000915]">
          {/* {post[0].tacTitle} */}
          Terms and Conditions
        </h1>
        <p className="text-[18px] leading-[32px]">
          {/* Last Updated: <span className="">{formattedDate}</span> */}
        </p>
      </div>
      <div
        className="text-gray-500 mt-5 post-content"
        // dangerouslySetInnerHTML={{ __html: post[0].tacData }}
      >
        <div>
          <h4 className="text-[40px] leading-[52px]">
            Agreement between User and <b>www.axiomsolinc.com</b>
          </h4>
          <p className="text-[18px] leading-[32px]">
            Welcome to <b>www.axiomsolinc.com</b>. The{" "}
            <b>www.axiomsolinc.com</b> website (the &quot;Site&quot;) is
            comprised of various web pages operated by Axiom Consulting.{" "}
            <b>www.axiomsolinc.com</b> is offered to you conditioned on your
            acceptance without modification of the terms, conditions, and
            notices contained herein (the &quot;Terms&quot;). Your use of{" "}
            <b>www.axiomsolinc.com</b> constitutes your agreement to all such
            Terms. Please read these terms carefully, and keep a copy of them
            for your reference.
          </p>
          <p className="text-[18px] leading-[32px]">
            <b>www.axiomsolinc.com</b> is an E-Commerce Site.
          </p>
          <p className="text-[18px] leading-[32px]">
            Software Development, Technology Consulting, Professional Staffing,
            Offshoring
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Privacy</h4>
          <p className="text-[18px] leading-[32px]">
            Your use of <b>www.axiomsolinc.com</b> is subject to Axiom
            Consulting&apos;s Privacy Policy. Please review our Privacy Policy,
            which also governs the Site and informs users of our data collection
            practices.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">
            Electronic Communications
          </h4>
          <p className="text-[18px] leading-[32px]">
            Visiting <b>www.axiomsolinc.com</b> or sending emails to Axiom
            Consulting constitutes electronic communications. You consent to
            receive electronic communications and you agree that all agreements,
            notices, disclosures and other communications that we provide to you
            electronically, via email and on the Site, satisfy any legal
            requirement that such communications be in writing.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">
            Children Under Thirteen
          </h4>
          <p className="text-[18px] leading-[32px]">
            Axiom Consulting does not knowingly collect, either online or
            offline, personal information from persons under the age of
            thirteen. If you are under 18, you may use{" "}
            <b>www.axiomsolinc.com</b> only with permission of a parent or
            guardian.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">
            Links to Third Party Sites/Third Party Services
          </h4>
          <p className="text-[18px] leading-[32px]">
            <b>www.axiomsolinc.com</b> may contain links to other websites
            (&quot;Linked Sites&quot;). The Linked Sites are not under the
            control of Axiom Consulting and Axiom Consulting is not responsible
            for the contents of any Linked Site, including without limitation
            any link contained in a Linked Site, or any changes or updates to a
            Linked Site. Axiom Consulting is providing these links to you only
            as a convenience, and the inclusion of any link does not imply
            endorsement by Axiom Consulting of the site or any association with
            its operators.
          </p>
          <p className="text-[18px] leading-[32px]">
            Certain services made available via <b>www.axiomsolinc.com</b> are
            delivered by third party sites and organizations. By using any
            product, service or functionality originating from the{" "}
            <b>www.axiomsolinc.com</b> domain, you hereby acknowledge and
            consent that Axiom Consulting may share such information and data
            with any third party with whom Axiom Consulting has a contractual
            relationship to provide the requested product, service or
            functionality on behalf of
            <b>www.axiomsolinc.com</b> users and customers.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">
            No Unlawful or Prohibited Use/Intellectual Property
          </h4>
          <p className="text-[18px] leading-[32px]">
            You are granted a non-exclusive, non-transferable, revocable license
            to access and use <b>www.axiomsolinc.com</b> strictly in accordance
            with these terms of use. As a condition of your use of the Site, you
            warrant to Axiom Consulting that you will not use the Site for any
            purpose that is unlawful or prohibited by these Terms. You may not
            use the Site in any manner which could damage, disable, overburden,
            or impair the Site or interfere with any other party&apos;s use and
            enjoyment of the Site. You may not obtain or attempt to obtain any
            materials or information through any means not intentionally made
            available or provided for through the Site.
          </p>
          <p className="text-[18px] leading-[32px]">
            All content included as part of the Service, such as text, graphics,
            logos, images, as well as the compilation thereof, and any software
            used on the Site, is the property of Axiom Consulting or its
            suppliers and protected by copyright and other laws that protect
            intellectual property and proprietary rights. You agree to observe
            and abide by all copyright and other proprietary notices, legends or
            other restrictions contained in any such content and will not make
            any changes thereto.
          </p>
          <p className="text-[18px] leading-[32px]">
            You will not modify, publish, transmit, reverse engineer,
            participate in the transfer or sale, create derivative works, or in
            any way exploit any of the content, in whole or in part, found on
            the Site. Axiom Consulting content is not for resale. Your use of
            the Site does not entitle you to make any unauthorized use of any
            protected content, and in particular you will not delete or alter
            any proprietary rights or attribution notices in any content. You
            will use protected content solely for your personal use, and will
            make no other use of the content without the express written
            permission of Axiom Consulting and the copyright owner. You agree
            that you do not acquire any ownership rights in any protected
            content. We do not grant you any licenses, express or implied, to
            the intellectual property of Axiom Consulting or our licensors
            except as expressly authorized by these Terms.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">International Users</h4>
          <p className="text-[18px] leading-[32px]">
            The Service is controlled, operated and administered by Axiom
            Consulting from our offices within the USA. If you access the
            Service from a location outside the USA, you are responsible for
            compliance with all local laws. You agree that you will not use the
            Axiom Consulting Content accessed through <b>www.axiomsolinc.com</b>{" "}
            in any country or in any manner prohibited by any applicable laws,
            restrictions or regulations.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Indemnification</h4>
          <p className="text-[18px] leading-[32px]">
            You agree to indemnify, defend and hold harmless Axiom Consulting,
            its officers, directors, employees, agents and third parties, for
            any losses, costs, liabilities and expenses (including reasonable
            attorney&apos;s fees) relating to or arising out of your use of or
            inability to use the Site or services, any user postings made by
            you, your violation of any terms of this Agreement or your violation
            of any rights of a third party, or your violation of any applicable
            laws, rules or regulations. Axiom Consulting reserves the right, at
            its own cost, to assume the exclusive defense and control of any
            matter otherwise subject to indemnification by you, in which event
            you will fully cooperate with Axiom Consulting in asserting any
            available defenses.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Arbitration</h4>
          <p className="text-[18px] leading-[32px]">
            In the event the parties are not able to resolve any dispute between
            them arising out of or concerning these Terms and Conditions, or any
            provisions hereof, whether in contract, tort, or otherwise at law or
            in equity for damages or any other relief, then such dispute shall
            be resolved only by final and binding arbitration pursuant to the
            Federal Arbitration Act, conducted by a single neutral arbitrator
            and administered by the American Arbitration Association, or a
            similar arbitration service selected by the parties, in a location
            mutually agreed upon by the parties. The arbitrator&apos;s award
            shall be final, and judgment may be entered upon it in any court
            having jurisdiction. In the event that any legal or equitable
            action, proceeding or arbitration arises out of or concerns these
            Terms and Conditions, the prevailing party shall be entitled to
            recover its costs and reasonable attorney&apos;s fees. The parties
            agree to arbitrate all disputes and claims in regards to these Terms
            and Conditions or any disputes arising as a result of these Terms
            and Conditions, whether directly or indirectly, including Tort
            claims that are a result of these Terms and Conditions. The parties
            agree that the Federal Arbitration Act governs the interpretation
            and enforcement of this provision. The entire dispute, including the
            scope and enforceability of this arbitration provision shall be
            determined by the Arbitrator. This arbitration provision shall
            survive the termination of these Terms and Conditions.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Class Action Waiver</h4>
          <p className="text-[18px] leading-[32px]">
            {/* Any arbitration under these Terms and Conditions will take place on
            an individual basis; class arbitrations and
            class/representative/collective actions are not permitted. THE
            PARTIES AGREE THAT A PARTY MAY BRING CLAIMS AGAINST THE OTHER ONLY
            IN EACH&apos;S INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS
            MEMBER IN ANY PUTATIVE CLASS, COLLECTIVE AND/ OR REPRESENTATIVE
            PROCEEDING, SUCH AS IN THE FORM OF A PRIVATE ATTORNEY GENERAL ACTION
            AGAINST THE OTHER. Further, unless both you and Axiom Consulting
            agree otherwise, the arbitrator may not consolidate more than one
            person&apos;s claims, and may not otherwise preside over any form of
            a representative or class proceeding. */}
            Any arbitration under these Terms and Conditions will take place on
            an individual basis; class arbitrations and
            class/representative/collective actions are not permitted. The
            parties agree that a party may bring claims against the other only
            in each&apos;s individual capacity, and not as a plaintiff or class
            member in any putative class, collective and/or representative
            proceeding, such as in the form of a private attorney general action
            against the other. Further, unless both you and Axiom Consulting
            agree otherwise, the arbitrator may not consolidate more than one
            person&apos;s claims, and may not otherwise preside over any form of a
            representative or class proceeding.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Liability Disclaimer</h4>
          <p className="text-[18px] leading-[32px]">
            {/* THE INFORMATION, SOFTWARE, PRODUCTS, AND SERVICES INCLUDED IN OR
            AVAILABLE THROUGH THE SITE MAY INCLUDE INACCURACIES OR TYPOGRAPHICAL
            ERRORS. CHANGES ARE PERIODICALLY ADDED TO THE INFORMATION HEREIN.
            AXIOM CONSULTING AND/OR ITS SUPPLIERS MAY MAKE IMPROVEMENTS AND/OR
            CHANGES IN THE SITE AT ANY TIME. */}
            The information, software, products, and services included in or
            available through the site may include inaccuracies or typographical
            errors. Changes are periodically added to the information herein.
            Axiom Consulting and/or its suppliers may make improvements and/or
            changes in the site at any time.
          </p>
          <p className="text-[18px] leading-[32px]">
            {/* AXIOM CONSULTING AND/OR ITS SUPPLIERS MAKE NO REPRESENTATIONS ABOUT
            THE SUITABILITY, RELIABILITY, AVAILABILITY, TIMELINESS, AND ACCURACY
            OF THE INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND RELATED
            GRAPHICS CONTAINED ON THE SITE FOR ANY PURPOSE. TO THE MAXIMUM
            EXTENT PERMITTED BY APPLICABLE LAW, ALL SUCH INFORMATION, SOFTWARE,
            PRODUCTS, SERVICES AND RELATED GRAPHICS ARE PROVIDED &quot;AS
            IS&quot; WITHOUT WARRANTY OR CONDITION OF ANY KIND. AXIOM CONSULTING
            AND/OR ITS SUPPLIERS HEREBY DISCLAIM ALL WARRANTIES AND CONDITIONS
            WITH REGARD TO THIS INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND
            RELATED GRAPHICS, INCLUDING ALL IMPLIED WARRANTIES OR CONDITIONS OF
            MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-
            INFRINGEMENT. */}
            Axiom Consulting and/or its suppliers make no representations about
            the suitability, reliability, availability, timeliness, and accuracy
            of the information, software, products, services, and related
            graphics contained on the site for any purpose. To the maximum
            extent permitted by applicable law, all such information, software,
            products, services, and related graphics are provided &quot;as is&quot;
            without warranty or condition of any kind. Axiom Consulting and/or
            its suppliers hereby disclaim all warranties and conditions with
            regard to this information, software, products, services, and
            related graphics, including all implied warranties or conditions of
            merchantability, fitness for a particular purpose, title, and
            non-infringement.
          </p>
          <p className="text-[18px] leading-[32px]">
            {/* TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL
            AXIOM CONSULTING AND/OR ITS SUPPLIERS BE LIABLE FOR ANY DIRECT,
            INDIRECT, PUNITIVE, INCIDENTAL, SPECIAL, CONSEQUENTIAL DAMAGES OR
            ANY DAMAGES WHATSOEVER INCLUDING, WITHOUT LIMITATION, DAMAGES FOR
            LOSS OF USE, DATA OR PROFITS, ARISING OUT OF OR IN ANY WAY CONNECTED
            WITH THE USE OR PERFORMANCE OF THE SITE, WITH THE DELAY OR INABILITY
            TO USE THE SITE OR RELATED SERVICES, THE PROVISION OF OR FAILURE TO
            PROVIDE SERVICES, OR FOR ANY INFORMATION, SOFTWARE, PRODUCTS,
            SERVICES AND RELATED GRAPHICS OBTAINED THROUGH THE SITE, OR
            OTHERWISE ARISING OUT OF THE USE OF THE SITE, WHETHER BASED ON
            CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY OR OTHERWISE, EVEN IF
            AXIOM CONSULTING OR ANY OF ITS SUPPLIERS HAS BEEN ADVISED OF THE
            POSSIBILITY OF DAMAGES. BECAUSE SOME STATES/JURISDICTIONS DO NOT
            ALLOW THE EXCLUSION OR LIMITATION OF LIABILITY FOR CONSEQUENTIAL OR
            INCIDENTAL DAMAGES, THE ABOVE LIMITATION MAY NOT APPLY TO YOU. IF
            YOU ARE DISSATISFIED WITH ANY PORTION OF THE SITE, OR WITH ANY OF
            THESE TERMS OF USE, YOUR SOLE AND EXCLUSIVE REMEDY IS TO DISCONTINUE
            USING THE SITE. */}
            To the maximum extent permitted by applicable law, in no event shall
            Axiom Consulting and/or its suppliers be liable for any direct,
            indirect, punitive, incidental, special, consequential damages or
            any damages whatsoever including, without limitation, damages for
            loss of use, data, or profits, arising out of or in any way
            connected with the use or performance of the site, with the delay or
            inability to use the site or related services, the provision of or
            failure to provide services, or for any information, software,
            products, services, and related graphics obtained through the site,
            or otherwise arising out of the use of the site, whether based on
            contract, tort, negligence, strict liability or otherwise, even if
            Axiom Consulting or any of its suppliers has been advised of the
            possibility of damages. Because some states/jurisdictions do not
            allow the exclusion or limitation of liability for consequential or
            incidental damages, the above limitation may not apply to you. If
            you are dissatisfied with any portion of the site, or with any of
            these terms of use, your sole and exclusive remedy is to discontinue
            using the site.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">
            Termination/Access Restriction
          </h4>
          <p className="text-[18px] leading-[32px]">
            Axiom Consulting reserves the right, in its sole discretion, to
            terminate your access to the Site and the related services or any
            portion thereof at any time, without notice. To the maximum extent
            permitted by law, this agreement is governed by the laws of the
            State of California and you hereby consent to the exclusive
            jurisdiction and venue of courts in California in all disputes
            arising out of or relating to the use of the Site. Use of the Site
            is unauthorized in any jurisdiction that does not give effect to all
            provisions of these Terms, including, without limitation, this
            section.
          </p>
          <p className="text-[18px] leading-[32px]">
            You agree that no joint venture, partnership, employment, or agency
            relationship exists between you and Axiom Consulting as a result of
            this agreement or use of the Site. Axiom Consulting&apos;s
            performance of this agreement is subject to existing laws and legal
            process, and nothing contained in this agreement is in derogation of
            Axiom Consulting&apos;s right to comply with governmental, court and
            law enforcement requests or requirements relating to your use of the
            Site or information provided to or gathered by Axiom Consulting with
            respect to such use. If any part of this agreement is determined to
            be invalid or unenforceable pursuant to applicable law including,
            but not limited to, the warranty disclaimers and liability
            limitations set forth above, then the invalid or unenforceable
            provision will be deemed superseded by a valid, enforceable
            provision that most closely matches the intent of the original
            provision and the remainder of the agreement shall continue in
            effect.
          </p>
          <p className="text-[18px] leading-[32px]">
            Unless otherwise specified herein, this agreement constitutes the
            entire agreement between the user and Axiom Consulting with respect
            to the Site and it supersedes all prior or contemporaneous
            communications and proposals, whether electronic, oral or written,
            between the user and Axiom Consulting with respect to the Site. A
            printed version of this agreement and of any notice given in
            electronic form shall be admissible in judicial or administrative
            proceedings based upon or relating to this agreement to the same
            extent and subject to the same conditions as other business
            documents and records originally generated and maintained in printed
            form. It is the express wish to the parties that this agreement and
            all related documents be written in English.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Changes to Terms</h4>
          <p className="text-[18px] leading-[32px]">
            Axiom Consulting reserves the right, in its sole discretion, to
            change the Terms under which <b>www.axiomsolinc.com</b> is offered.
            The most current version of the Terms will supersede all previous
            versions. Axiom Consulting encourages you to periodically review the
            Terms to stay informed of our updates.
          </p>
        </div>
        <div>
          <h4 className="text-[40px] leading-[52px]">Contact Us</h4>
          <p className="text-[18px] leading-[32px]">
            Axiom Consulting welcomes your questions or comments regarding the
            Terms:
          </p>
          <p className="text-[18px] leading-[32px]">
            Axiom Consulting <br /> 2768 Sepulveda Blvd #1062 <br /> Torrance,
            California 90505
          </p>
          <br />
          <p className="text-[18px] leading-[32px]">
            <span className="font-bold">Email Address: </span> <br />{" "}
            Info@axiomsolinc.com <br /> <br />
            <span className="font-bold"> Telephone number: </span> <br />{" "}
            3107073291 <br /> <br />
            Effective as of April 01, 2023
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;
