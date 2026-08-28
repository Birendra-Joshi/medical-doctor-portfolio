"use client";

import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface AccordionItem {
  title: string;
  content: string | React.ReactNode;
  badge?: string;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export const Accordion = ({ items, allowMultiple = false }: AccordionProps) => {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    if (allowMultiple) {
      setOpenIndices((prev) =>
        prev.includes(index)
          ? prev.filter((i) => i !== index)
          : [...prev, index]
      );
    } else {
      setOpenIndices((prev) => (prev.includes(index) ? [] : [index]));
    }
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndices.includes(index);
        return (
          <motion.div
            key={index}
            className="border border-medical-200 rounded-lg overflow-hidden bg-white hover:border-medical-300 transition-colors"
          >
            <motion.button
              onClick={() => toggleItem(index)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-medical-50 transition-colors"
            >
              <div className="text-left">
                <p className="font-semibold text-medical-900">{item.title}</p>
                {item.badge && (
                  <span className="text-xs font-semibold text-teal-600 mt-1">
                    {item.badge}
                  </span>
                )}
              </div>
              {isOpen ? (
                <ChevronUp className="text-teal-600" />
              ) : (
                <ChevronDown className="text-medical-400" />
              )}
            </motion.button>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="px-6 py-4 border-t border-medical-200 bg-medical-50 text-medical-700 text-sm leading-relaxed"
              >
                {item.content}
              </motion.div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
};

interface TabsProps {
  tabs: {
    label: string;
    content: React.ReactNode;
  }[];
  defaultTab?: number;
}

export const Tabs = ({ tabs, defaultTab = 0 }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div>
      {/* Tab buttons */}
      <div className="flex gap-1 border-b border-medical-200 overflow-x-auto">
        {tabs.map((tab, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-6 py-3 font-semibold text-sm whitespace-nowrap border-b-2 transition-colors ${
              activeTab === index
                ? "border-teal-600 text-teal-600 bg-teal-50"
                : "border-transparent text-medical-600 hover:text-medical-900"
            }`}
            whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
          >
            {tab.label}
          </motion.button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="py-6"
      >
        {tabs[activeTab].content}
      </motion.div>
    </div>
  );
};
