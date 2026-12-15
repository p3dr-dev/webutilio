import { jsxDEV } from 'react/jsx-dev-runtime';
import React, { useState } from 'react';
import { u as useTranslations } from './Layout.BrcqcYue.js';

const FORMSUBMIT_EMAIL = "pedrosimoescontato17@gmail.com";
const FeedbackForm = ({ lang }) => {
  const t = useTranslations(lang);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const lastSubmitTimeRef = React.useRef(0);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const now = Date.now();
    if (now - lastSubmitTimeRef.current < 5e3) return;
    lastSubmitTimeRef.current = now;
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    object["subject"] = `New Feedback from SLIT.IO (${lang.toUpperCase()})`;
    object["from_name"] = "SLIT.IO Feedback Form";
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(object)
      });
      const result = await response.json();
      if (response.ok) {
        setSubmitStatus("success");
        form.reset();
      } else {
        setSubmitStatus("error");
        setErrorMessage(result.message || t("components.feedbackForm.errorMessage"));
      }
    } catch {
      setSubmitStatus("error");
      setErrorMessage(t("components.feedbackForm.errorMessage"));
    } finally {
      setIsSubmitting(false);
    }
  };
  if (submitStatus === "success") {
    return /* @__PURE__ */ jsxDEV("div", { className: "bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative text-center dark:bg-green-900 dark:text-green-200 dark:border-green-700", children: [
      /* @__PURE__ */ jsxDEV("strong", { className: "font-bold block mb-2", children: [
        "✅ ",
        t("components.feedbackForm.successHeading")
      ] }, void 0, true, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 63,
        columnNumber: 9
      }, undefined),
      /* @__PURE__ */ jsxDEV("span", { className: "block sm:inline", children: t("components.feedbackForm.successMessage") }, void 0, false, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 64,
        columnNumber: 9
      }, undefined),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setSubmitStatus("idle"),
          className: "mt-4 text-sm underline hover:text-green-900 dark:hover:text-green-100",
          children: t("feedbackPage.sendAnother")
        },
        void 0,
        false,
        {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
          lineNumber: 65,
          columnNumber: 9
        },
        undefined
      )
    ] }, void 0, true, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 62,
      columnNumber: 7
    }, undefined);
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md", children: /* @__PURE__ */ jsxDEV("form", { onSubmit: handleSubmit, children: [
    /* @__PURE__ */ jsxDEV("input", { type: "hidden", name: "_captcha", value: "false" }, void 0, false, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 78,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("input", { type: "hidden", name: "_honey", value: "" }, void 0, false, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 79,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("input", { type: "hidden", name: "_template", value: "box" }, void 0, false, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 80,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxDEV("label", { htmlFor: "name", className: "block text-left text-gray-700 dark:text-gray-200 font-bold mb-2", children: t("components.feedbackForm.nameLabel") }, void 0, false, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 83,
        columnNumber: 11
      }, undefined),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "text",
          id: "name",
          name: "name",
          className: "w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white",
          placeholder: t("components.feedbackForm.namePlaceholder")
        },
        void 0,
        false,
        {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
          lineNumber: 86,
          columnNumber: 11
        },
        undefined
      )
    ] }, void 0, true, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 82,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxDEV("label", { htmlFor: "email", className: "block text-left text-gray-700 dark:text-gray-200 font-bold mb-2", children: t("components.feedbackForm.emailLabel") }, void 0, false, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 93,
        columnNumber: 11
      }, undefined),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          type: "email",
          id: "email",
          name: "email",
          required: true,
          className: "w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white",
          placeholder: t("components.feedbackForm.emailPlaceholder")
        },
        void 0,
        false,
        {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
          lineNumber: 96,
          columnNumber: 11
        },
        undefined
      )
    ] }, void 0, true, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 92,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxDEV("label", { htmlFor: "message", className: "block text-left text-gray-700 dark:text-gray-200 font-bold mb-2", children: t("components.feedbackForm.messageLabel") }, void 0, false, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 103,
        columnNumber: 11
      }, undefined),
      /* @__PURE__ */ jsxDEV(
        "textarea",
        {
          id: "message",
          name: "message",
          rows: 5,
          className: "w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900 dark:text-white",
          placeholder: t("components.feedbackForm.messagePlaceholder"),
          required: true
        },
        void 0,
        false,
        {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
          lineNumber: 106,
          columnNumber: 11
        },
        undefined
      )
    ] }, void 0, true, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 102,
      columnNumber: 9
    }, undefined),
    submitStatus === "error" && /* @__PURE__ */ jsxDEV("div", { className: "mb-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative dark:bg-red-900 dark:text-red-200 dark:border-red-700", role: "alert", children: errorMessage }, void 0, false, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
      lineNumber: 117,
      columnNumber: 11
    }, undefined),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "submit",
        disabled: isSubmitting,
        className: `w-full font-bold py-3 px-4 rounded-md transition-colors ${isSubmitting ? "bg-gray-400 cursor-not-allowed text-gray-200 dark:bg-gray-600" : "bg-purple-600 text-white hover:bg-purple-700"}`,
        children: isSubmitting ? t("components.feedbackForm.sending") : t("components.feedbackForm.submitButton")
      },
      void 0,
      false,
      {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
        lineNumber: 122,
        columnNumber: 9
      },
      undefined
    )
  ] }, void 0, true, {
    fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
    lineNumber: 77,
    columnNumber: 7
  }, undefined) }, void 0, false, {
    fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/FeedbackForm.tsx",
    lineNumber: 76,
    columnNumber: 5
  }, undefined);
};

export { FeedbackForm as F };
