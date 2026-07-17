import styles from "./form.module.css"

export function Form({ children }) {
    return (
        <div>
            <form className={styles.form}>
                {children}
            </form>
        </div>
    )
}