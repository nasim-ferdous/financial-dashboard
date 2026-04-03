import React, { createContext, useContext, useEffect, useState } from "react";

import { mockTransactions } from "../data";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [role, setRole] = useState("viewer"); // Default role
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("my_transactions");
    return saved ? JSON.parse(saved) : mockTransactions;
  });

  // Function to switch roles
  const toggleRole = () => {
    setRole((prev) => (prev === "viewer" ? "admin" : "viewer"));
  };

  // Function to add a transaction (Admin only logic will be handled in the UI)
  const addTransaction = (newTx) => {
    setTransactions([newTx, ...transactions]);
  };

  // Function to delete a transaction
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };
  useEffect(() => {
    localStorage.setItem("my_transactions", JSON.stringify(transactions));
  }, [transactions]);

  return (
    <UserContext.Provider
      value={{
        transactions,
        role,
        toggleRole,
        addTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// Custom hook for easy access
export const useUser = () => useContext(UserContext);

export default UserProvider;
