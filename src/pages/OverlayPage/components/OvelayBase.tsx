import { ReactNode, RefObject, useImperativeHandle, useState } from "react";
import clsx from "clsx";

import styles from "./OverlayBase.module.scss";
import { AnimatePresence, motion } from "motion/react";

export type OverlayBaseRef = {
  show: (content: ReactNode, hasBackdrop?: boolean) => void;
  hide: () => void;
};

export function OverlayBase({
  ref,
}: {
  ref: RefObject<OverlayBaseRef | null>;
}) {
  const [content, setContent] = useState<ReactNode>();
  const [visible, setVisible] = useState(false);
  const [backdrop, setBackdrop] = useState(false);

  useImperativeHandle(ref, () => ({
    show: (c: ReactNode, backdrop: boolean = true) => {
      setContent(c);
      setVisible(true);
      setBackdrop(backdrop);
    },
    hide: () => {
      setVisible(false);
      setBackdrop(false);
    },
  }));

  return (
    <div className={clsx(styles.container)}>
      <div
        className={clsx(
          styles.backdrop,
          visible && backdrop && styles.backdropVisible
        )}
      ></div>

      <AnimatePresence>
        {visible && (
          <motion.div className={clsx(styles.content)}>{content}</motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
