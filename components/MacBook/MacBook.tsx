"use client";

import Keyboard from "./Keyboard";
import MacBookScreen from "./MacBookScreen";
import "./macbook.css";

export default function MacBook() {
  return (
    <div className="mac-fit">
      <div className="mac-scale">
        <div className="macbook">
          {/* ============== SCREEN LID ============== */}

          <div className="mac-lid">
            <div className="mac-bezel">
              <span
                className="mac-camera"
                aria-hidden="true"
              />

              <div className="mac-screen">
                <MacBookScreen />
              </div>

              <div className="mac-glare" />
              <div className="ms-dim" />
            </div>
          </div>

          <div className="mac-hinge" aria-hidden="true" />

          {/* ============== BASE ============== */}

          <div className="mac-base">
            <div className="mac-deck">
              <div className="mac-kb-zone">
                <div
                  className="mac-speaker"
                  aria-hidden="true"
                />

                <Keyboard />

                <div
                  className="mac-speaker"
                  aria-hidden="true"
                />
              </div>

              <div
                className="mac-trackpad"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div
          className="mac-contact-shadow"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
