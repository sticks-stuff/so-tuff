/**
 * @name so tuff
 * @version 1.0.0
 * @description so tuff
 * @author sharlot
 */

module.exports = (() => {
	const config = {
		info: {
			name: "so-tuff",
			authors: [{ name: "sharlot" }],
			version: "1.0.0",
			description: "so tuff"
		}
	};

	const TARGET_USERNAME = "93.7fm Demon";

	const skulls = [
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/123963169-1946901345-removebg-preview.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/2795203bb88b9debaaad6cfdebc7cebc.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/49142-sigma2-3014527644.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/66e99db1f5c63f46f7415051_020-3812193867.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/6998-mindblown-995855331.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/73064-sigma-3452245496.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/90222-troll-face-3865456775.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/fgjhsjgfh-removebg-preview.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/freaky-skull.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/hqdefault.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/icons8-moai-330-2485645377.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/screenshot_20251020_163229-removebg-preview.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/simple-bone-skull-large-size-of-emoji-skull-vector-3125517820-removebg-preview.png",
		"https://sticks-stuff.github.io/so-tuff/textures/skulls/z-removebg-preview.png",
	];

	const sounds = [
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef1.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef2.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef3.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef4.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef5.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef6.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef7.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef8.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef9.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef10.ogg",
		"https://sticks-stuff.github.io/so-tuff/sounds/phonk/ef11.ogg",
	];


	let overlayActive = false;
	let listener = null;

	return class SoTuff {
		getName() { return config.info.name; }
		getDescription() { return config.info.description; }
		getVersion() { return config.info.version; }
		getAuthor() { return config.info.authors.map(a => a.name).join(", "); }

		start() {
			this.observeMessages();
		}

		stop() {
			this.removeOverlay();
			if (listener) listener.disconnect();
		}

		observeMessages() {
			const chat = document.querySelector("[class*='chatContent']");
			if (!chat) return;
			
			listener = new MutationObserver(mutations => {
				for (const mutation of mutations) {
					for (const node of mutation.addedNodes) {
						if (!(node instanceof HTMLElement)) continue;
						const messageElem = node.querySelector?.("[class*='message']");
						if (!messageElem) continue;

						const usernameElem = messageElem.querySelector("[class*='username']");
						const username = usernameElem?.innerText?.trim();
						if (username === TARGET_USERNAME && !overlayActive) {
							overlayActive = true;
							this.showOverlay();
						}
					}
				}
			});

			listener.observe(chat, { childList: true, subtree: true });
		}

		showOverlay() {
			const overlay = document.createElement("div");
			overlay.id = "skull-overlay";
			Object.assign(overlay.style, {
				position: "fixed",
				top: "0",
				left: "0",
				width: "100%",
				height: "100%",
				backgroundColor: "rgba(0, 0, 0, 0.5)",
				zIndex: "99999",
				display: "flex",
				alignItems: "flex-end",
				justifyContent: "center",
				pointerEvents: "none"
			});

			const skullImg = document.createElement("img");
			skullImg.src = skulls[Math.floor(Math.random() * skulls.length)];
			Object.assign(skullImg.style, {
				maxWidth: "200px",
				marginBottom: "40px",
				opacity: "0.9"
			});

			overlay.appendChild(skullImg);
			document.body.appendChild(overlay);

			const sound = new Audio(sounds[Math.floor(Math.random() * sounds.length)]);
			sound.volume = 0.6;

			sound.addEventListener("ended", () => {
				this.removeOverlay();
				overlayActive = false;
			});

			sound.play().catch(console.error);
		}

		removeOverlay() {
			const overlay = document.getElementById("skull-overlay");
			if (overlay) overlay.remove();
		}
	};
})();
