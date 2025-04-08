"use client";
import { useDispatch } from "react-redux";
import { User, Phone } from "lucide-react";
import { deleteContact } from "../../redux/contactsOps";
import styles from "./Contact.module.css";

const Contact = ({ contact }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(contact.id));
  };

  return (
    <li className={styles.item}>
      <div className={styles.contactInfo}>
        <span className={styles.name}>
          <User className={styles.icon} size={18} />
          {contact.name}
        </span>
        <span className={styles.phone}>
          <Phone className={styles.icon} size={18} />
          {contact.number}
        </span>
      </div>
      <button className={styles.deleteButton} onClick={handleDelete}>
        Delete
      </button>
    </li>
  );
};

export default Contact;
