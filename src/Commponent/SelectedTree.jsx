import React, { use, useState } from "react";
import { FaFolder, FaFolderOpen } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import useAuthStore from "../Store/useAuthStore";

function TreeNode({ label, children }) {
  const [open, setOpen] = useState(false);

 const {user} = useAuthStore();

 

  return (
    <div className="mb-2 ml-4">
      <div
        className="flex items-center cursor-pointer select-none hover:space-x-2"
        onClick={() => setOpen(!open)}
      >
        {open ? <FaFolderOpen className="mr-2" /> : <FaFolder className="mr-2" />}
        <span className="font-bold">{label}</span>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="ml-6 mt-1"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SelectTree({ data }) {
  return (
    <div className="p-4 m-2 rounded-lg bg-gray-800 shadow-lg max-h-96 overflow-y-auto">
      {data?.map((section, idx) => (
        <TreeNode key={idx} label={section.Key}>
          {section.content.length > 0 ? (
            section.content.map((item, i) =>
              typeof item === "object" ? (
                <TreeNode key={i} label={`${item.name || "Item"} ${i + 1}`}>
                  {Object.entries(item).map(([k, v]) =>
                    typeof v === "object" ? (
                      <TreeNode key={k} label={k} >
                        {JSON.stringify(v)}
                      </TreeNode>
                    ) : (
                      <div key={k} className="ml-4">
                        <span className="font-semibold">{k}: </span>
                        {v}
                      </div>
                    )
                  )}
                </TreeNode>
              ) : (
                <div key={i} className="ml-4">
                  {item}
                </div>
              )
            )
          ) : (
            <div className="text-gray-500 italic"> <span className="text-5xl">.</span>No Data</div>
          )}
        </TreeNode>
      ))}
    </div>
  );
}

export default SelectTree;
