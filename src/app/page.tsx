import { Form } from "@public/components/Form";
import styles from "./page.module.css";

export default function Home() {
  const onSubmut = (formData: FormData) => {
    console.log(formData)

  }
  return (
    <div className={styles.page}>
      <h1>Your form with db connection</h1>
      <main className={styles.main}>
      <Form/>
      </main>
    </div>
  );
}
