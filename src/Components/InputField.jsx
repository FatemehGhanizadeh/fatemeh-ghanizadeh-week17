import React from 'react'
import styles from './InputField.module.css'

const InputField = React.forwardRef(
  ({ name, type, placeholder, error, ...rest }, ref) => {
    return (
      <div className={styles.inputField}>
        <input
          name={name}
          type={type}
          placeholder={placeholder}
          ref={ref}
          {...rest}
        />
        {error && <p className={styles.error}>{error}</p>}
      </div>
    );
  }
);

export default InputField