import { Form } from "@public/components/Form";
import styles from "./page.module.css";
import { List } from "@public/components/List";

export default function Home() {

  return (
    <div className={styles.page}>
      <h1>Your form with db connection</h1>
      <main className={styles.main}>
      <Form/>
      <List/>
      </main>
    </div>
  );
}
