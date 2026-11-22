import { site } from "../data/site"

// El correo, con un punto de corte después de la @: en pantallas angostas
// pasa a la línea siguiente como "usuario@ / dominio.com", nunca a mitad de palabra.
export default function EmailText({ email = site.email }) {
  const at = email.indexOf("@")
  if (at < 0) return email
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  )
}
