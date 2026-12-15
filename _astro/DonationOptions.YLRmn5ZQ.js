import { jsxDEV } from 'react/jsx-dev-runtime';
import { useState, useRef, useEffect } from 'react';
import { D as DONATION_LINKS, u as useTranslations } from './Layout.80PSigsc.js';

const DonationOptions = ({ lang }) => {
  const t = useTranslations(lang);
  const [toastMessage, setToastMessage] = useState("");
  const timerRef = useRef(null);
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);
  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(`${label} ${t("donation.copied")}`);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setToastMessage(""), 3e3);
    } catch {
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto space-y-8 relative", children: [
    toastMessage && /* @__PURE__ */ jsxDEV("div", { className: "fixed bottom-5 right-5 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg animate-bounce", children: toastMessage }, void 0, false, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
      lineNumber: 35,
      columnNumber: 9
    }, undefined),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-8", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col items-center text-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-green-100 dark:bg-green-900/30 p-3 rounded-2xl mb-4", children: /* @__PURE__ */ jsxDEV("svg", { className: "w-8 h-8 text-green-600 dark:text-green-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 45,
          columnNumber: 127
        }, undefined) }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 45,
          columnNumber: 13
        }, undefined) }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 44,
          columnNumber: 11
        }, undefined),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-2xl font-bold text-gray-800 dark:text-white mb-2", children: t("donation.title") }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 47,
          columnNumber: 12
        }, undefined),
        /* @__PURE__ */ jsxDEV("p", { className: "text-gray-600 dark:text-gray-300 mb-6 text-sm", children: t("donation.description") }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 48,
          columnNumber: 11
        }, undefined),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-white p-2 rounded-xl shadow-inner border border-gray-200 mb-6", children: /* @__PURE__ */ jsxDEV("img", { src: "/static/images/pix_qrcode.png", alt: t("donation.qrCodeAlt"), className: "w-48 h-48 rounded-lg" }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 51,
          columnNumber: 13
        }, undefined) }, void 0, false, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 50,
          columnNumber: 11
        }, undefined),
        /* @__PURE__ */ jsxDEV("div", { className: "w-full relative", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block text-left pl-1", children: t("donation.pixKeyLabel") }, void 0, false, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 55,
            columnNumber: 13
          }, undefined),
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between w-full p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500 transition-colors group", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-xs sm:text-sm text-gray-600 dark:text-gray-300 truncate mr-2 select-all", children: DONATION_LINKS.pixKey }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 57,
              columnNumber: 15
            }, undefined),
            /* @__PURE__ */ jsxDEV(
              "span",
              {
                role: "button",
                tabIndex: 0,
                onKeyDown: (e) => {
                  if (e.key === "Enter" || e.key === " ") handleCopy(DONATION_LINKS.pixKey, "Pix");
                },
                className: "text-gray-400 group-hover:text-green-500 transition-colors cursor-pointer shrink-0",
                "aria-label": t("donation.copy"),
                onClick: () => handleCopy(DONATION_LINKS.pixKey, "Pix"),
                children: /* @__PURE__ */ jsxDEV("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 68,
                  columnNumber: 96
                }, undefined) }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 68,
                  columnNumber: 17
                }, undefined)
              },
              void 0,
              false,
              {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 60,
                columnNumber: 15
              },
              undefined
            )
          ] }, void 0, true, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 56,
            columnNumber: 13
          }, undefined)
        ] }, void 0, true, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 54,
          columnNumber: 11
        }, undefined)
      ] }, void 0, true, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
        lineNumber: 43,
        columnNumber: 9
      }, undefined),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 mb-6", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-blue-100 dark:bg-blue-900/30 p-2 rounded-xl", children: /* @__PURE__ */ jsxDEV("svg", { className: "w-6 h-6 text-blue-600 dark:text-blue-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 81,
              columnNumber: 131
            }, undefined) }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 81,
              columnNumber: 19
            }, undefined) }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 80,
              columnNumber: 17
            }, undefined),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-gray-800 dark:text-white", children: t("donation.international") }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 83,
              columnNumber: 17
            }, undefined)
          ] }, void 0, true, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 79,
            columnNumber: 14
          }, undefined),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxDEV("a", { href: DONATION_LINKS.paypal, target: "_blank", rel: "noopener noreferrer", className: "flex items-center p-4 rounded-xl bg-[#0070BA]/5 hover:bg-[#0070BA]/10 border border-transparent hover:border-[#0070BA]/30 transition-all group", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#0070BA] font-bold text-xl mr-4 shadow-sm", children: "P" }, void 0, false, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 88,
                columnNumber: 20
              }, undefined),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-gray-800 dark:text-gray-200 group-hover:text-[#0070BA] transition-colors", children: t("donation.methods.paypal") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 90,
                  columnNumber: 23
                }, undefined),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-gray-500", children: t("donation.descriptions.paypal") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 91,
                  columnNumber: 23
                }, undefined)
              ] }, void 0, true, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 89,
                columnNumber: 20
              }, undefined)
            ] }, void 0, true, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 87,
              columnNumber: 17
            }, undefined),
            /* @__PURE__ */ jsxDEV("a", { href: DONATION_LINKS.kofi, target: "_blank", rel: "noopener noreferrer", className: "flex items-center p-4 rounded-xl bg-[#FF5E5B]/5 hover:bg-[#FF5E5B]/10 border border-transparent hover:border-[#FF5E5B]/30 transition-all group", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#FF5E5B] font-bold text-lg mr-4 shadow-sm", children: "☕" }, void 0, false, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 96,
                columnNumber: 20
              }, undefined),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-gray-800 dark:text-gray-200 group-hover:text-[#FF5E5B] transition-colors", children: t("donation.methods.kofi") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 98,
                  columnNumber: 23
                }, undefined),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-gray-500", children: t("donation.descriptions.kofi") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 99,
                  columnNumber: 23
                }, undefined)
              ] }, void 0, true, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 97,
                columnNumber: 20
              }, undefined)
            ] }, void 0, true, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 95,
              columnNumber: 17
            }, undefined),
            /* @__PURE__ */ jsxDEV("a", { href: DONATION_LINKS.stripe, target: "_blank", rel: "noopener noreferrer", className: "flex items-center p-4 rounded-xl bg-[#635BFF]/5 hover:bg-[#635BFF]/10 border border-transparent hover:border-[#635BFF]/30 transition-all group", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "w-10 h-10 flex items-center justify-center rounded-full bg-white text-[#635BFF] font-bold text-lg mr-4 shadow-sm", children: "S" }, void 0, false, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 104,
                columnNumber: 20
              }, undefined),
              /* @__PURE__ */ jsxDEV("div", { children: [
                /* @__PURE__ */ jsxDEV("div", { className: "font-bold text-gray-800 dark:text-gray-200 group-hover:text-[#635BFF] transition-colors", children: t("donation.methods.stripe") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 106,
                  columnNumber: 23
                }, undefined),
                /* @__PURE__ */ jsxDEV("div", { className: "text-xs text-gray-500", children: t("donation.descriptions.stripe") }, void 0, false, {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 107,
                  columnNumber: 23
                }, undefined)
              ] }, void 0, true, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 105,
                columnNumber: 20
              }, undefined)
            ] }, void 0, true, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 103,
              columnNumber: 17
            }, undefined)
          ] }, void 0, true, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 86,
            columnNumber: 14
          }, undefined)
        ] }, void 0, true, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 78,
          columnNumber: 11
        }, undefined),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3 mb-6", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "bg-orange-100 dark:bg-orange-900/30 p-2 rounded-xl", children: /* @__PURE__ */ jsxDEV("svg", { className: "w-6 h-6 text-orange-600 dark:text-orange-400", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M13 10V3L4 14h7v7l9-11h-7z" }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 117,
              columnNumber: 135
            }, undefined) }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 117,
              columnNumber: 19
            }, undefined) }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 116,
              columnNumber: 17
            }, undefined),
            /* @__PURE__ */ jsxDEV("h2", { className: "text-xl font-bold text-gray-800 dark:text-white", children: t("donation.crypto") }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 119,
              columnNumber: 17
            }, undefined)
          ] }, void 0, true, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 115,
            columnNumber: 14
          }, undefined),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
            { id: "btc", label: t("donation.methods.btc"), addr: DONATION_LINKS.crypto.btc, color: "text-orange-500" },
            { id: "eth", label: t("donation.methods.eth"), addr: DONATION_LINKS.crypto.eth, color: "text-purple-500" },
            { id: "usdt", label: t("donation.methods.usdt"), addr: DONATION_LINKS.crypto.usdt, color: "text-green-500" }
          ].map((coin) => /* @__PURE__ */ jsxDEV("div", { className: "group", children: [
            /* @__PURE__ */ jsxDEV("label", { className: `text-xs font-bold ${coin.color} uppercase tracking-wider mb-1 block pl-1`, children: coin.label }, void 0, false, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 129,
              columnNumber: 21
            }, undefined),
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between w-full p-2.5 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-gray-400 transition-all", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "font-mono text-xs text-gray-600 dark:text-gray-400 truncate mr-2 select-all w-full", children: coin.addr }, void 0, false, {
                fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                lineNumber: 131,
                columnNumber: 23
              }, undefined),
              /* @__PURE__ */ jsxDEV(
                "span",
                {
                  role: "button",
                  tabIndex: 0,
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") handleCopy(coin.addr, coin.label);
                  },
                  className: "text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-200 cursor-pointer shrink-0",
                  "aria-label": t("donation.copy"),
                  onClick: () => handleCopy(coin.addr, coin.label),
                  children: /* @__PURE__ */ jsxDEV("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsxDEV("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" }, void 0, false, {
                    fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                    lineNumber: 142,
                    columnNumber: 104
                  }, undefined) }, void 0, false, {
                    fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                    lineNumber: 142,
                    columnNumber: 25
                  }, undefined)
                },
                void 0,
                false,
                {
                  fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
                  lineNumber: 134,
                  columnNumber: 23
                },
                undefined
              )
            ] }, void 0, true, {
              fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
              lineNumber: 130,
              columnNumber: 21
            }, undefined)
          ] }, coin.id, true, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 128,
            columnNumber: 19
          }, undefined)) }, void 0, false, {
            fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
            lineNumber: 122,
            columnNumber: 14
          }, undefined)
        ] }, void 0, true, {
          fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
          lineNumber: 114,
          columnNumber: 11
        }, undefined)
      ] }, void 0, true, {
        fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
        lineNumber: 75,
        columnNumber: 9
      }, undefined)
    ] }, void 0, true, {
      fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
      lineNumber: 40,
      columnNumber: 7
    }, undefined)
  ] }, void 0, true, {
    fileName: "C:/Users/Tavimm/AppData/Local/Temp/opencode/webutilio/src/components/DonationOptions.tsx",
    lineNumber: 32,
    columnNumber: 5
  }, undefined);
};

export { DonationOptions as D };
