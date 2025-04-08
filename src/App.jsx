"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchContacts } from "./redux/contactsOps";
import { selectError, selectLoading } from "./redux/contactsSlice";
import ContactForm from "./components/ContactForm/ContactForm";
import ContactList from "./components/ContactList/ContactList";
import SearchBox from "./components/SearchBox/SearchBox";
import styles from "./App.module.css";

const App = () => {
  const dispatch = useDispatch();
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);

  useEffect(() => {
    dispatch(fetchContacts());
  }, [dispatch]);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Phonebook</h1>
      <div className={styles.content}>
        <div className={styles.leftColumn}>
          <ContactForm />
          <div className={styles.searchBoxContainer}>
            <SearchBox />
          </div>
        </div>

        <div className={styles.rightColumn}>
          {isLoading && <p className={styles.loading}>Loading contacts...</p>}
          {error && <p className={styles.error}>Error: {error}</p>}
          <div className={styles.contactsContainer}>
            <ContactList />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
