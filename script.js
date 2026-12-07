// CHARACTER PAGE INTERACTION — click a tab to reveal a different part of Wolly's profile.
    const tabContent = document.getElementById("tab-content");
    const tabButtons = document.querySelectorAll(".tab");

    const characterInfo = {
      traits: {
        title: "Curious by nature",
        text: "Wolly is optimistic, resourceful and almost physically incapable of leaving a mysterious button unpressed."
      },
      skills: {
        title: "A puzzle-solving survivor",
        text: "He notices tiny details, thinks on his feet and can improvise a solution with whatever happens to be lying around."
      },
      weakness: {
        title: "Spectacularly unlucky",
        text: "If there is a trap in a room, Wolly will find it. If there are two traps, he will somehow activate both."
      }
    };

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedTab = button.dataset.tab;
        tabButtons.forEach((tab) => {
          tab.classList.remove("active");
          tab.setAttribute("aria-selected", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-selected", "true");
        tabContent.innerHTML = `<h3>${characterInfo[selectedTab].title}</h3>${characterInfo[selectedTab].text}`;
      });
    });

    // FORM LOGIC — variables, data types, validation, switch/case and if/else.
    const missionForm = document.getElementById("mission-form");
    const feedback = document.getElementById("feedback");
    const destinationSelect = document.getElementById("destination");
    const locationModal = document.getElementById("location-modal");
    const locationModalTitle = document.getElementById("location-modal-title");
    const locationModalDescription = document.getElementById("location-modal-description");
    const specificLocationSelect = document.getElementById("specific-location");
    const confirmLocationButton = document.getElementById("confirm-location");
    const cancelLocationButton = document.getElementById("cancel-location");
    let selectedSpecificLocation = "";
    let selectedPuzzleChallenge = null;
    const puzzleSelect = document.getElementById("puzzle");
    const puzzleHint = document.getElementById("puzzle-hint");
    const puzzleModal = document.getElementById("puzzle-modal");
    const puzzleModalTitle = document.getElementById("puzzle-modal-title");
    const puzzleModalDescription = document.getElementById("puzzle-modal-description");
    const specificPuzzleSelect = document.getElementById("specific-puzzle");
    const confirmPuzzleButton = document.getElementById("confirm-puzzle");
    const cancelPuzzleButton = document.getElementById("cancel-puzzle");

    // These profiles keep every puzzle type specific to the confirmed real-world location.
    // Riddle topics name real communities respectfully; all puzzle scenarios are fictional.
    const locationProfiles = {
      "Amazon Rainforest": {animals:"Amazon wildlife", people:"Yanomami, Kayapó and Tikuna peoples", feature:"the Amazon River and its tributaries", setting:"the rainforest canopy and flooded forest"},
      "Congo Basin": {animals:"Congo Basin wildlife", people:"Baka, Mbuti and Twa/Batwa communities", feature:"the Congo Basin forest and river network", setting:"the rainforest and its great rivers"},
      "Indonesian Rainforests": {animals:"Indonesian rainforest wildlife", people:"Dayak peoples of Borneo, Asmat of Papua and Mentawai communities", feature:"the Indonesian islands and volcanic landscapes", setting:"the island rainforests and coastal passages"},
      "Sahara Desert": {animals:"Saharan wildlife", people:"Tuareg and other Amazigh communities", feature:"the Sahara's dunes, oases and trade routes", setting:"the shifting dunes and desert wells"},
      "Kalahari Desert": {animals:"Kalahari wildlife", people:"San communities, including Ju/'hoansi and other Kalahari peoples", feature:"the Kalahari's pans, grasslands and waterholes", setting:"the dry grasslands and sandy pans"},
      "Death Valley": {animals:"Death Valley wildlife", people:"the Timbisha Shoshone people, whose homeland includes Death Valley", feature:"Death Valley's salt flats, canyons and moving stones", setting:"the salt flats and steep desert canyons"},
      "Greenland": {animals:"Greenland's Arctic wildlife", people:"Kalaallit Inuit communities", feature:"Greenland's ice sheet, fjords and glaciers", setting:"the glaciers and frozen fjords"},
      "Antarctica": {animals:"Antarctic wildlife", people:"the history of Antarctic exploration (Antarctica has no Indigenous population)", feature:"Antarctica's ice shelves, mountains and polar environment", setting:"the ice shelves and crevasse fields"},
      "Siberia": {animals:"Siberian wildlife", people:"Evenki, Sakha and Nenets communities", feature:"Siberia's taiga, permafrost and Lake Baikal region", setting:"the taiga and frozen lakes"},
      "Atlantic Ocean": {animals:"Atlantic marine life", people:"Atlantic coastal Indigenous communities, including Taíno and Guna peoples in the wider Caribbean region", feature:"the Atlantic's currents, islands and underwater ridges", setting:"the reefs, islands and submerged passages"},
      "Arctic Ocean": {animals:"Arctic marine life", people:"Inuit, Yupik and Chukchi communities of the Arctic region", feature:"the Arctic Ocean's sea ice, islands and currents", setting:"the shifting sea ice and polar waters"},
      "Pacific Ocean": {animals:"Pacific marine life", people:"Pacific peoples, including Māori, Native Hawaiian and Chamorro communities", feature:"the Pacific's islands, reefs and volcanic trenches", setting:"the coral reefs and volcanic passages"},
      "Indian Ocean": {animals:"Indian Ocean marine life", people:"coastal and island communities of the Indian Ocean, including Swahili Coast and Maldivian communities", feature:"the Indian Ocean's monsoon currents, reefs and island chains", setting:"the coral atolls and monsoon-swept waters"}
    };

    function buildPuzzleChoices(location, type) {
      const profile = locationProfiles[location];
      if (type === "riddle") return [
        `A riddle about ${profile.animals}`,
        `A riddle about ${profile.people}`,
        `A riddle about ${profile.feature}`
      ];
      if (type === "mechanism") return [
        `A counterweight lock inspired by ${profile.setting}`,
        `A water, tide or pressure-powered gear system found in ${location}`,
        `A rotating stone mechanism that controls a hidden passage in ${location}`
      ];
      if (type === "pattern") return [
        `Decode a trail of clues left by ${profile.animals}`,
        `Find a repeating pattern in a map of ${profile.feature}`,
        `Read a sequence hidden in the shapes and textures of ${profile.setting}`
      ];
      return [
        `Escape a chamber as conditions change across ${profile.setting}`,
        `Find the safe route through a maze inspired by ${profile.feature}`,
        `Reach the exit before a location-themed hazard closes the passage in ${location}`
      ];
    }

    // Each destination opens its own list of real-world regions.
    const destinationLocations = {
      jungle: {
        title: "Choose a jungle",
        description: "Which jungle should Wolly explore?",
        options: ["Amazon Rainforest", "Congo Basin", "Indonesian Rainforests"]
      },
      desert: {
        title: "Choose a desert",
        description: "Which desert should Wolly attempt to cross?",
        options: ["Sahara Desert", "Kalahari Desert", "Death Valley"]
      },
      ice: {
        title: "Choose a frozen wilderness",
        description: "Where should Wolly search for the Frozen Labyrinth?",
        options: ["Greenland", "Antarctica", "Siberia"]
      },
      temple: {
        title: "Choose an ocean",
        description: "In which ocean is the Sunken Temple hidden?",
        options: ["Atlantic Ocean", "Arctic Ocean", "Pacific Ocean", "Indian Ocean"]
      }
    };

    function closeLocationModal() {
      locationModal.hidden = true;
      document.body.classList.remove("modal-open");
    }

    destinationSelect.addEventListener("change", () => {
      const destination = destinationSelect.value;
      selectedSpecificLocation = "";
      selectedPuzzleChallenge = null;
      puzzleSelect.value = "";
      puzzleSelect.disabled = true;
      puzzleHint.textContent = "Choose and confirm a destination first.";
      specificPuzzleSelect.innerHTML = '<option value="">Choose a challenge</option>';
      specificLocationSelect.innerHTML = '<option value="">Choose a region</option>';
      if (!destination || !destinationLocations[destination]) {
        closeLocationModal();
        return;
      }

      const locationDetails = destinationLocations[destination];
      locationModalTitle.textContent = locationDetails.title;
      locationModalDescription.textContent = locationDetails.description;
      locationDetails.options.forEach((location) => {
        const option = document.createElement("option");
        option.value = location;
        option.textContent = location;
        specificLocationSelect.appendChild(option);
      });
      locationModal.hidden = false;
      document.body.classList.add("modal-open");
      specificLocationSelect.focus();
    });

    confirmLocationButton.addEventListener("click", () => {
      if (!specificLocationSelect.value) {
        specificLocationSelect.focus();
        return;
      }
      selectedSpecificLocation = specificLocationSelect.value;
      closeLocationModal();
      puzzleSelect.disabled = false;
      puzzleHint.textContent = `Now choose a puzzle tailored to ${selectedSpecificLocation}.`;
      showFeedback(`Location selected: ${selectedSpecificLocation}. Now choose the kind of puzzle Wolly will face.`);
    });

    cancelLocationButton.addEventListener("click", () => {
      destinationSelect.value = "";
      selectedSpecificLocation = "";
      selectedPuzzleChallenge = null;
      puzzleSelect.value = "";
      puzzleSelect.disabled = true;
      puzzleHint.textContent = "Choose and confirm a destination first.";
      closeLocationModal();
    });

    function closePuzzleModal() {
      puzzleModal.hidden = true;
      document.body.classList.remove("modal-open");
    }

    const puzzleTypeNames = {
      riddle: "Ancient riddle",
      mechanism: "Mechanical contraption",
      pattern: "Hidden pattern",
      escape: "Timed escape challenge"
    };

    puzzleSelect.addEventListener("change", () => {
      const puzzleType = puzzleSelect.value;
      selectedPuzzleChallenge = null;
      specificPuzzleSelect.innerHTML = '<option value="">Choose a challenge</option>';
      if (!puzzleType) {
        closePuzzleModal();
        return;
      }
      if (!selectedSpecificLocation || !locationProfiles[selectedSpecificLocation]) {
        puzzleSelect.value = "";
        showFeedback("Choose and confirm Wolly's destination before choosing a puzzle.", true);
        return;
      }
      puzzleModalTitle.textContent = `${puzzleTypeNames[puzzleType]}: ${selectedSpecificLocation}`;
      puzzleModalDescription.textContent = `Choose the ${puzzleTypeNames[puzzleType].toLowerCase()} that best suits this location.`;
      buildPuzzleChoices(selectedSpecificLocation, puzzleType).forEach((choice) => {
        const option = document.createElement("option");
        option.value = choice;
        option.textContent = choice;
        specificPuzzleSelect.appendChild(option);
      });
      puzzleModal.hidden = false;
      document.body.classList.add("modal-open");
      specificPuzzleSelect.focus();
    });

    confirmPuzzleButton.addEventListener("click", () => {
      if (!specificPuzzleSelect.value) {
        specificPuzzleSelect.focus();
        return;
      }
      selectedPuzzleChallenge = {
        type: puzzleSelect.value,
        title: specificPuzzleSelect.value,
        description: `${specificPuzzleSelect.value}. Wolly must solve this location-inspired challenge.`
      };
      closePuzzleModal();
      puzzleHint.textContent = `Selected: ${selectedPuzzleChallenge.title}`;
      showFeedback(`Puzzle selected: ${selectedPuzzleChallenge.title}. Wolly's challenge is now set.`);
    });

    cancelPuzzleButton.addEventListener("click", () => {
      puzzleSelect.value = "";
      selectedPuzzleChallenge = null;
      puzzleHint.textContent = "Choose a puzzle type and confirm its challenge.";
      closePuzzleModal();
    });

    puzzleModal.addEventListener("click", (event) => {
      if (event.target === puzzleModal) {
        puzzleSelect.value = "";
        selectedPuzzleChallenge = null;
        closePuzzleModal();
      }
    });

    locationModal.addEventListener("click", (event) => {
      if (event.target === locationModal) {
        destinationSelect.value = "";
        selectedSpecificLocation = "";
        selectedPuzzleChallenge = null;
        puzzleSelect.value = "";
        puzzleSelect.disabled = true;
        puzzleHint.textContent = "Choose and confirm a destination first.";
        closeLocationModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !locationModal.hidden) {
        destinationSelect.value = "";
        selectedSpecificLocation = "";
        selectedPuzzleChallenge = null;
        puzzleSelect.value = "";
        puzzleSelect.disabled = true;
        puzzleHint.textContent = "Choose and confirm a destination first.";
        closeLocationModal();
      } else if (event.key === "Escape" && !puzzleModal.hidden) {
        puzzleSelect.value = "";
        selectedPuzzleChallenge = null;
        closePuzzleModal();
      }
    });

    function showFeedback(message, isError = false) {
      feedback.textContent = message;
      feedback.classList.toggle("error", isError);
      feedback.style.display = "block";
    }

    missionForm.addEventListener("submit", (event) => {
      event.preventDefault();

      // STRING variables: text entered or selected by the visitor.
      const visitorName = document.getElementById("visitorName").value.trim();
      const visitorEmail = document.getElementById("visitorEmail").value.trim();
      const destination = document.getElementById("destination").value;
      const puzzle = puzzleSelect.value;

      // NUMBER variable: convert the input text into a number for comparisons.
      const dangerLevel = Number(document.getElementById("danger").value);

      // BOOLEAN variable: checkbox is either true or false.
      const hasLuckyCharm = document.getElementById("luckyCharm").checked;

      // IF / ELSE validation: stop the form if required information is missing or invalid.
      if (visitorName === "") {
        showFeedback("Please enter your name before sending Wolly on an adventure.", true);
        return;
      } else if (!visitorEmail.includes("@") || !visitorEmail.includes(".")) {
        showFeedback("Please enter a valid email address.", true);
        return;
      } else if (destination === "") {
        showFeedback("Choose a destination for Wolly first.", true);
        return;
      } else if (selectedSpecificLocation === "") {
        showFeedback("Choose a specific region for Wolly's destination first.", true);
        return;
      } else if (puzzle === "" || !selectedPuzzleChallenge) {
        showFeedback("Choose a puzzle type and confirm its location-specific challenge first.", true);
        return;
      } else if (!Number.isInteger(dangerLevel) || dangerLevel < 1 || dangerLevel > 10) {
        showFeedback("Danger level must be a whole number between 1 and 10.", true);
        return;
      }

      // SWITCH / CASE: each destination creates a different story detail.
      let destinationMessage = "";
      switch (destination) {
        case "jungle":
          destinationMessage = "the Lost Jungle, where the trees are hiding more than just birds";
          break;
        case "desert":
          destinationMessage = "the Whispering Desert, where the sand seems to move by itself";
          break;
        case "ice":
          destinationMessage = "the Frozen Labyrinth, where every wrong turn makes the ice crack";
          break;
        case "temple":
          destinationMessage = "the Sunken Temple, where the floor is definitely not as solid as it looks";
          break;
        default:
          destinationMessage = "somewhere suspiciously quiet";
      }

      // IF / ELSE: danger level changes the mission warning.
      let dangerMessage = "";
      if (dangerLevel <= 3) {
        dangerMessage = "It sounds almost manageable. Almost.";
      } else if (dangerLevel <= 7) {
        dangerMessage = "Expect hidden switches, narrow escapes and at least one unpleasant surprise.";
      } else {
        dangerMessage = "This is a terrible idea. Wolly has already stepped on the pressure plate.";
      }

      // The popup stores a challenge that matches both the puzzle type and chosen location.
      const puzzleMessage = `${selectedPuzzleChallenge.description} Puzzle type: ${puzzleTypeNames[puzzle]}.`;

      let charmMessage = "";
      if (hasLuckyCharm) {
        charmMessage = " His lucky charm is packed. It will probably make things worse.";
      } else {
        charmMessage = " He is travelling light — and relying on actual problem-solving for once.";
      }

      const missionMessage = `MISSION ACCEPTED, ${visitorName.toUpperCase()}! Wolly is heading to ${destinationMessage}, specifically ${selectedSpecificLocation}. Chosen challenge: ${selectedPuzzleChallenge.title}. ${puzzleMessage} ${dangerMessage}${charmMessage} (Mission danger: ${dangerLevel}/10.)`;
      showFeedback(missionMessage);
    });

    // Subtle reveal-on-scroll effect; the page remains readable if motion is reduced.
    const revealItems = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      revealItems.forEach((item) => observer.observe(item));
    } else {
      revealItems.forEach((item) => item.classList.add("visible"));
    }
