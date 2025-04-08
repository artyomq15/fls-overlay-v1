import { ReactNode, RefObject, useImperativeHandle, useState } from "react";
import clsx from "clsx";

import styles from "./OverlayBase.module.scss";
import { AnimatePresence, motion } from "motion/react";

export type OverlayBaseRef = {
  show: (content: ReactNode) => void;
  hide: () => void;
};

export function OverlayBase({
  ref,
}: {
  ref: RefObject<OverlayBaseRef | null>;
}) {
  const [content, setContent] = useState<ReactNode>();
  const [visible, setVisible] = useState(false);

  useImperativeHandle(ref, () => ({
    show: (c: ReactNode) => {
      setContent(c);
      setVisible(true);
    },
    hide: () => {
      setVisible(false);
    },
  }));

  return (
    <div className={clsx(styles.container, visible && styles.containerVisible)}>
      <div
        className={clsx(styles.backdrop, visible && styles.backdropVisible)}
      ></div>

      <AnimatePresence>
        {visible && (
          <motion.div className={clsx(styles.content)} exit={{ opacity: 0 }}>
            {content}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
