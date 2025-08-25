import React from "react";
import styles from "./page.module.css";
import Image from "next/image";
import { notFound } from "next/navigation";

async function getData(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) {
    return notFound();
  }
  return res.json();
}

const BlogPost = async ({ params }) => {
  const data = await getData(params.id);
  return (
    <div className={styles.container}>
      <div className={styles.top}>
        <div className={styles.info}>
          <h1 className={styles.title}>{data.title}</h1>
          <p className={styles.desc}>{data.body}</p>
          <div className={styles.author}>
            <Image
              src="https://images.pexels.com/photos/18071152/pexels-photo-18071152.jpeg"
              alt=""
              width={40}
              height={40}
              className={styles.avatar}
            />
            <span className={styles.username}>John Doe</span>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <Image
            src="https://images.pexels.com/photos/32768325/pexels-photo-32768325.png"
            alt=""
            fill={true}
            className={styles.image}
          />
        </div>
      </div>
      <div className={styles.content}>
        <p className={styles.text}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. A cupiditate
          dolor laboriosam odit ad blanditiis iusto animi porro, sunt voluptatum
          doloribus possimus corrupti accusantium doloremque quam voluptatibus
          quisquam nesciunt, non rerum aliquid mollitia. Modi explicabo
          perferendis laborum odit doloribus quo quia impedit id sapiente
          ratione dolorem fugit, quis repellendus nisi? Est rerum earum
          perspiciatis excepturi! Sint asperiores laborum voluptatem hic dolorem
          praesentium excepturi, laboriosam consequuntur, dolore veritatis
          voluptas quae molestiae deserunt, repellendus ab quo quia esse
          perferendis cupiditate tempora fuga nam est. Tempora neque omnis
          dolore molestiae culpa dolorum alias consequatur, quos hic. Minus
          nobis aliquam possimus facere maiores cum et incidunt, enim ipsa,
          animi consequatur nam tenetur perferendis, nesciunt exercitationem
          quae error dicta asperiores impedit porro. Architecto deleniti hic
          impedit, provident tenetur explicabo nisi beatae accusamus asperiores.
          Unde labore optio ipsa quo atque quidem et quod asperiores, excepturi
          obcaecati tempore possimus sit doloribus deleniti ex vero delectus
          autem nostrum? Cum assumenda nesciunt recusandae eos. Ipsa, hic?
          Praesentium dignissimos asperiores unde quo, ut itaque voluptas
          maiores ipsa doloribus eos tempora officiis, adipisci culpa accusamus
          corrupti fuga fugiat nihil officia iure accusantium beatae obcaecati
          laudantium veniam deserunt? Quisquam ex magnam animi a repellat nam
          quidem, excepturi similique ipsa ratione ducimus. Ut.
        </p>
      </div>
    </div>
  );
};

export default BlogPost;
