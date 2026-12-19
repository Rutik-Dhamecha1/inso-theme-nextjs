"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  attachUtmToForms,
  getUtmFields,
  initUtmTracking,
  UtmFields,
} from "@/lib/utm";

const RANDOM_VALS = [
  "12345678901234567890",
  "23456789012345678901",
  "34567890123456789012",
  "45678901234567890123",
  "56789012345678901234",
  "67890123456789012345",
  "78901234567890123456",
  "89012345678901234567",
  "90123456789012345678",
  "01234567890123456789",
];

interface FormValues {
  fname: string;
  lname: string;
  phone: string;
  email: string;
}

interface FormErrors {
  fname: string;
  lname: string;
  phone: string;
  email: string;
}

function validateFields(values: FormValues): {
  valid: boolean;
  errors: FormErrors;
} {
  const errors: FormErrors = { fname: "", lname: "", phone: "", email: "" };
  let valid = true;

  if (!values.fname) {
    errors.fname = "Enter Valid First Name";
    valid = false;
  } else if (!/^[a-zA-Z ]*$/.test(values.fname)) {
    errors.fname = "Numeric Name Not Allowed";
    valid = false;
  } else if (values.fname.includes(" ")) {
    errors.fname = "Spaces are not allowed";
    valid = false;
  }

  if (!values.lname) {
    errors.lname = "Enter Valid Last Name";
    valid = false;
  } else if (!/^[a-zA-Z ]*$/.test(values.lname)) {
    errors.lname = "Numeric Name Not Allowed";
    valid = false;
  } else if (values.lname.includes(" ")) {
    errors.lname = "Spaces are not allowed";
    valid = false;
  }

  if (!/^\(?([6-9]{1})\)?([0-9]{9})$/.test(values.phone)) {
    errors.phone = "Enter Valid Mobile Number";
    valid = false;
  }

  if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(values.email)) {
    errors.email = "Enter Valid Email Address";
    valid = false;
  }

  return { valid, errors };
}

export function Header({
  page = "home",
  sitename = "insomniacs",
  callingnumber = "",
  siteurl = "/",
}: {
  page?: "home" | "privacy-policy" | "thankyou";
  sitename?: string;
  callingnumber?: string;
  siteurl?: string;
}) {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalFormType, setModalFormType] = useState<string>("enquire");
  const [stickyOpen, setStickyOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [randomVal] = useState(
    () => RANDOM_VALS[Math.floor(Math.random() * RANDOM_VALS.length)]
  );
  const [utmFields, setUtmFields] = useState<UtmFields>({
    USOURCE: "",
    UMEDIUM: "",
    UCAMPAIGN: "",
    UCONTENT: "",
    UTERM: "",
    IUSOURCE: "",
    IUMEDIUM: "",
    IUCAMPAIGN: "",
    IUCONTENT: "",
    IUTERM: "",
    IREFERRER: "",
    LREFERRER: "",
    ILANDPAGE: "",
    VISITS: "1",
    tracker_code: "",
    gclid: ""
  });

  const [modalValues, setModalValues] = useState<FormValues>({
    fname: "",
    lname: "",
    phone: "",
    email: "",
  });
  const [modalErrors, setModalErrors] = useState<FormErrors>({
    fname: "",
    lname: "",
    phone: "",
    email: "",
  });
  const [modalSubmitting, setModalSubmitting] = useState(false);

  const [stickyValues, setStickyValues] = useState<FormValues>({
    fname: "",
    lname: "",
    phone: "",
    email: "",
  });
  const [stickyErrors, setStickyErrors] = useState<FormErrors>({
    fname: "",
    lname: "",
    phone: "",
    email: "",
  });
  const [stickySubmitting, setStickySubmitting] = useState(false);

  useEffect(() => {
    initUtmTracking();
    setUtmFields(getUtmFields());
    attachUtmToForms();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.documentElement.classList.add("insomenu-active");
      document.body.classList.add("insomenu-active");
    } else {
      document.documentElement.classList.remove("insomenu-active");
      document.body.classList.remove("insomenu-active");
    }
    return () => {
      document.documentElement.classList.remove("insomenu-active");
      document.body.classList.remove("insomenu-active");
    };
  }, [menuOpen]);

  useEffect(() => {
    if (modalOpen) {
      document.documentElement.classList.add("is-active");
    } else {
      document.documentElement.classList.remove("is-active");
    }
    return () => {
      document.documentElement.classList.remove("is-active");
    };
  }, [modalOpen]);

  useEffect(() => {
    if (page !== "home") return;
    const onScroll = () => {
      const headerEl = document.querySelector("#header");
      const headerHeight = headerEl ? headerEl.clientHeight : 80;
      const sections = document.querySelectorAll(".section");
      let current = "home";
      sections.forEach((sec) => {
        const el = sec as HTMLElement;
        if (window.scrollY >= el.offsetTop - headerHeight - 100) {
          current = el.getAttribute("id") || current;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);

  const openForm = (type: string) => {
    setModalFormType(type);
    setModalOpen(true);
  };

  const closeForm = () => {
    if (modalSubmitting) return;
    setModalOpen(false);
    setModalSubmitting(false);
    setModalValues({ fname: "", lname: "", phone: "", email: "" });
    setModalErrors({ fname: "", lname: "", phone: "", email: "" });
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    setMenuOpen(false);
    if (page !== "home") return;
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      const headerEl = document.querySelector("#header");
      const offset = headerEl ? headerEl.clientHeight : 0;
      const top =
        target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    } else if (targetId === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async (
    e: React.FormEvent,
    which: "modal" | "sticky"
  ) => {
    e.preventDefault();
    const values = which === "modal" ? modalValues : stickyValues;
    const { valid, errors } = validateFields(values);

    if (which === "modal") {
      setModalErrors(errors);
    } else {
      setStickyErrors(errors);
    }

    if (!valid) return;

    if (which === "modal") setModalSubmitting(true);
    else setStickySubmitting(true);

    try {
      const utm = getUtmFields();
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          formtype: which === "modal" ? modalFormType : "contact",
          site_url: siteurl,
          contact: "",
          random_val: randomVal,
          ...utm,
        }),
      });
      const data = await res.json();

      // Test mode (settings.mode === "test"): matches PHP inc-leads.php behavior
      // of NOT redirecting to the thank-you page, and instead displaying the
      // email subject/body that would have been sent (on its own page here).
      if (data.mode === "test" && data.mailPreview) {
        try {
          sessionStorage.setItem(
            "mailPreview",
            JSON.stringify(data.mailPreview)
          );
        } catch {
          // ignore storage errors
        }
        router.push("/mail-preview");
        return;
      }

      const targetUrl = data.redirectUrl || "/thankyou?reg=fail";

      // Only close the modal/sticky form immediately if the redirect stays on
      // the home page (e.g. validation/insertion errors). When navigating to
      // /thankyou or another page, keep the modal open until the new page
      // renders and unmounts Header so there is no flash of the home screen.
      if (page === "home" && targetUrl.startsWith("/?")) {
        setModalOpen(false);
        setModalSubmitting(false);
        setStickyOpen(false);
        setStickySubmitting(false);
        document.documentElement.classList.remove("is-active", "insomenu-active");
        document.body.classList.remove("insomenu-active");
      }

      router.push(targetUrl);
    } catch {
      router.push("/thankyou?reg=fail");
    }
  };

  return (
    <>
      <header id="header">
        <div className="columns is-vcentered is-mobile is-gapless">
          <div className="column col-header">
            <a href="/" className="theme-logo">
              <picture>
                <img
                  src="/images/logo.webp"
                  alt={`${sitename} Logo`}
                  width={145}
                  height={70}
                />
              </picture>
            </a>
          </div>
          <div className="column col-header">
            <div className="theme-menu-wrapper">
              <div
                id="menu-trigger"
                className="menu-trigger insomenu-bars"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span></span>
              </div>
              <nav className="theme-menu">
                <ul>
                  <li className="menu-item">
                    <a
                      className={`menu-link ${
                        page === "home" && activeSection === "home"
                          ? "active"
                          : ""
                      }`}
                      href={page === "home" ? "#home" : "/#home"}
                      onClick={(e) => handleAnchorClick(e, "#home")}
                    >
                      Home
                    </a>
                  </li>
                  <li className="menu-item">
                    <a
                      className={`menu-link ${
                        page === "home" && activeSection === "section-about-us"
                          ? "active"
                          : ""
                      }`}
                      href={
                        page === "home"
                          ? "#section-about-us"
                          : "/#section-about-us"
                      }
                      onClick={(e) =>
                        handleAnchorClick(e, "#section-about-us")
                      }
                    >
                      About Us
                    </a>
                  </li>
                  <li className="menu-item">
                    <a
                      className={`menu-link ${
                        page === "home" && activeSection === "footer"
                          ? "active"
                          : ""
                      }`}
                      href={page === "home" ? "#footer" : "/#footer"}
                      onClick={(e) => handleAnchorClick(e, "#footer")}
                    >
                      Contact Us
                    </a>
                  </li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {page === "home" && (
        <>
          {callingnumber ? (
            <a href={`tel:${callingnumber}`} className="call-btn">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#fff"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="feather feather-phone"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          ) : null}

          <button
            type="button"
            className="btn btn-primary sticky-btn-enquire"
            onClick={() => openForm("enquire")}
          >
            Enquire Now
          </button>
          <button
            type="button"
            className="btn btn-primary sticky-btn-enquire sticky-brochure"
            onClick={() => openForm("brochure")}
          >
            Download Brochure
          </button>

          {/* Modal Enquire / Brochure Form */}
          <div
            id="register-modal"
            className={`theme-modal ${modalOpen ? "is-active" : ""}`}
          >
            <div
              className="theme-modal-background"
              onClick={closeForm}
            ></div>
            <div className="theme-modal-card">
              <button
                type="button"
                className="close"
                aria-label="close"
                onClick={closeForm}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="feather feather-x"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
              <div className="theme-modal-card-body">
                <form
                  className="nobottommargin"
                  id="inquiry"
                  name="scontactform"
                  onSubmit={(e) => handleSubmit(e, "modal")}
                  noValidate
                  autoComplete="off"
                >
                  <h3 id="leadmodaltitle" className="modal-title">
                    {modalFormType === "brochure"
                      ? "Download Brochure"
                      : "Enquire Now"}
                  </h3>
                  <div className="columns is-multiline is-mobile is-vcentered row-register">
                    <div className="column is-12-mobile is-6-tablet is-6-desktop is-6-widescreen col-register">
                      <div className="col-form">
                        <input
                          type="text"
                          className="form-control fname"
                          name="fname"
                          id="inquiry-fname"
                          placeholder="First Name*"
                          maxLength={100}
                          value={modalValues.fname}
                          onChange={(e) => {
                            const next = {
                              ...modalValues,
                              fname: e.target.value,
                            };
                            setModalValues(next);
                            setModalErrors(validateFields(next).errors);
                          }}
                          required
                        />
                        <label
                          className="error-msg fnameerror"
                          id="inquiryformerror-1"
                        >
                          {modalErrors.fname}
                        </label>
                      </div>
                    </div>
                    <div className="column is-12-mobile is-6-tablet is-6-desktop is-6-widescreen col-register">
                      <div className="col-form">
                        <input
                          type="text"
                          className="form-control lname"
                          name="lname"
                          id="inquiry-lname"
                          placeholder="Last Name*"
                          maxLength={100}
                          value={modalValues.lname}
                          onChange={(e) => {
                            const next = {
                              ...modalValues,
                              lname: e.target.value,
                            };
                            setModalValues(next);
                            setModalErrors(validateFields(next).errors);
                          }}
                          required
                        />
                        <label className="error-msg" id="inquiryformerror-2">
                          {modalErrors.lname}
                        </label>
                      </div>
                    </div>
                    <div className="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
                      <div className="col-form">
                        <input
                          type="text"
                          className="form-control phone numeric custom-phone-control"
                          name="phone"
                          id="inquiry-phone"
                          maxLength={10}
                          placeholder="Mobile Number*"
                          value={modalValues.phone}
                          onChange={(e) => {
                            const val = e.target.value.replace(/\D/g, "");
                            const next = { ...modalValues, phone: val };
                            setModalValues(next);
                            setModalErrors(validateFields(next).errors);
                          }}
                          required
                        />
                        <label className="error-msg" id="inquiryformerror-3">
                          {modalErrors.phone}
                        </label>
                      </div>
                    </div>
                    <div className="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
                      <div className="col-form">
                        <input
                          type="text"
                          className="form-control email"
                          name="email"
                          id="inquiry-email"
                          placeholder="Email Address*"
                          value={modalValues.email}
                          onChange={(e) => {
                            const next = {
                              ...modalValues,
                              email: e.target.value,
                            };
                            setModalValues(next);
                            setModalErrors(validateFields(next).errors);
                          }}
                          required
                        />
                        <label className="error-msg" id="inquiryformerror-4">
                          {modalErrors.email}
                        </label>
                      </div>
                    </div>
                    <input type="hidden" name="formtype" id="formtype" value={modalFormType} />
                    <input type="hidden" name="tracker_code" value={utmFields.tracker_code} />
                    <input type="hidden" name="gclid" value={utmFields.gclid} />
                    <input type="hidden" name="site_url" value={siteurl} />
                    <input type="hidden" name="contact" value="" />
                    <input type="hidden" name="random_val" value={randomVal} />
                    <div className="column is-12-mobile is-12-tablet is-12-desktop is-12-widescreen col-register">
                      <button
                        className="btn btn-white full-width inquiry-submit"
                        type="submit"
                        id="inquiry-submit"
                        disabled={modalSubmitting}
                      >
                        <span>
                          {modalSubmitting ? "Submitting..." : "Submit"}
                        </span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Sticky Bottom Form */}
          <div
            id="sticky-bottom-form"
            className={`sticky-bottom-form clearfix ${
              stickyOpen ? "open" : ""
            }`}
          >
            <div className="sticky-bottom-form-inner">
              <form
                className="nobottommargin clearfix"
                id="contactform-bottom"
                name="contactform-bottom"
                onSubmit={(e) => handleSubmit(e, "sticky")}
                noValidate
              >
                <div className="row-form">
                  <div
                    className="col-form-title"
                    onClick={() => setStickyOpen((prev) => !prev)}
                  >
                    <h3>Enquire Now</h3>
                    <span className="close-form">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="feather feather-x"
                      >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </span>
                  </div>
                  <div className="col-form">
                    <input
                      type="text"
                      className="form-control fname"
                      name="fname"
                      id="inquiry1-fname"
                      placeholder="First Name*"
                      maxLength={100}
                      value={stickyValues.fname}
                      onChange={(e) => {
                        const next = {
                          ...stickyValues,
                          fname: e.target.value,
                        };
                        setStickyValues(next);
                        setStickyErrors(validateFields(next).errors);
                      }}
                      required
                    />
                    <label className="error-msg" id="inquiry1formerror-1">
                      {stickyErrors.fname}
                    </label>
                  </div>
                  <div className="col-form">
                    <input
                      type="text"
                      className="form-control fname"
                      name="lname"
                      id="inquiry1-lname"
                      placeholder="Last Name*"
                      maxLength={100}
                      value={stickyValues.lname}
                      onChange={(e) => {
                        const next = {
                          ...stickyValues,
                          lname: e.target.value,
                        };
                        setStickyValues(next);
                        setStickyErrors(validateFields(next).errors);
                      }}
                      required
                    />
                    <label className="error-msg" id="inquiry1formerror-2">
                      {stickyErrors.lname}
                    </label>
                  </div>
                  <div className="col-form">
                    <input
                      type="text"
                      className="form-control phone numeric custom-phone-control"
                      name="phone"
                      id="inquiry1-phone"
                      maxLength={10}
                      placeholder="Mobile Number*"
                      value={stickyValues.phone}
                      onChange={(e) => {
                        const val = e.target.value.replace(/\D/g, "");
                        const next = { ...stickyValues, phone: val };
                        setStickyValues(next);
                        setStickyErrors(validateFields(next).errors);
                      }}
                      required
                    />
                    <label className="error-msg" id="inquiry1formerror-3">
                      {stickyErrors.phone}
                    </label>
                  </div>
                  <div className="col-form">
                    <input
                      type="text"
                      className="form-control email"
                      name="email"
                      id="inquiry1-email"
                      placeholder="Email Address*"
                      value={stickyValues.email}
                      onChange={(e) => {
                        const next = {
                          ...stickyValues,
                          email: e.target.value,
                        };
                        setStickyValues(next);
                        setStickyErrors(validateFields(next).errors);
                      }}
                      required
                    />
                    <label className="error-msg" id="inquiry1formerror-4">
                      {stickyErrors.email}
                    </label>
                  </div>
                  <input type="hidden" name="formtype" value="contact" />
                  <input type="hidden" name="tracker_code" value={utmFields.tracker_code} />
                  <input type="hidden" name="gclid" value={utmFields.gclid} />
                  <input type="hidden" name="site_url" value={siteurl} />
                  <input type="hidden" name="contact" value="" />
                  <input type="hidden" name="random_val" value={randomVal} />
                  <div className="col-form col-form-btn" id="submit">
                    <button
                      id="inquiry1-submit"
                      className="btn btn-white full-width inquiry-submit1"
                      type="submit"
                      disabled={stickySubmitting}
                    >
                      <span>
                        {stickySubmitting ? "Submitting..." : "Submit"}
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
}

