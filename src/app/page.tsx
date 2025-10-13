import Image from "next/image";
import styles from "./page.module.css";
import { CustomInput } from "@components/CustomInput";

export default function Home() {
  return (
    <div className={styles.page}>
      <h1>Your form with db connection</h1>
      <main className={styles.main}>
        <form  className={styles.forn} action="POST">
          <CustomInput value="name"/>
        </form>
      </main>

    </div>
  );
}
