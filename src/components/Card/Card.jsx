import styles from './Card.module.css';

export default function Card({ imagem, nome, descricao, campeao }) {
    return (
        <article className={styles.card}>
            <img src={imagem || "/img/sem_foto.png"} alt={nome} />
            <h2>{nome || "Sem informação"}</h2>
            <p className={styles.descricao}>{descricao}</p>
            <p>
                <span>Campeão:</span> {campeao ? '🏆'.repeat(campeao) : "Nunca foi campeão"}
            </p>
        </article>
    );
}
