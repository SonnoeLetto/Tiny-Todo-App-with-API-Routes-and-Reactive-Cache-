import { Form } from "@public/components/Form";
import styles from "./page.module.css";

export default function Home() {

  return (
    <div className={styles.page}>
      <h1>Your form with db connection</h1>
      <main className={styles.main}>
      <Form/>
      </main>
    </div>
  );
}
