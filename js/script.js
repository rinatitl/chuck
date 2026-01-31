let sample = new Vue({
	el: '#app',
	data: {
		people: [],
		// {name: "Oliver", points: 1, change: 0},
		// 		 {name: "Dragon", points: 2, change: 0},
		// 		 {name: "Jane",   points: 3, change: 0},
		// 		 {name: "Lina",   points: 40, change: 0},
		// 		 {name: "Kas",    points: 5, change: 0},
		// 		 {name: "Sofa",   points: 6, change: 0},
		// 		 {name: "Den",    points: 7, change: 0}
		nameInput: '',
		isReady: false,
		maxPoints: 200,
		endBonus: 50,
		newPoints: [],
		btnClass: '',
		isChuckErrorArr: [],
		isChuckError: false,
		saidChuck: -1,
		saidSuperChuck: -1,
		minInArr: 5000,
		countMin: 0,
		indexMin: -1,
		whichChuckSuper: -1,
		isToShow: [],
		roundNumber: 0,
		gameEnded: false,
		deleteHover: '',
	},
	methods: {
		weAreReady() {
			if (this.people.length >= 2) {
				this.isReady = true;
				this.deleteHover = '';
			}
			else
				UIkit.notification({message: 'Минимум 2 игрока', status: 'danger', pos: 'top-left'});
		},
		weAreNotReady() {
			this.isReady = false;
		},
		addPerson() {
			if(this.nameInput != ""&&this.nameInput.length>=3) {
				this.nameInput = 
					this.nameInput[0].toUpperCase() + this.nameInput.substring(1);
				let obj = {name: this.nameInput, points: 0, change: 0};
				this.people.push(obj);
				this.nameInput = "";
			} 
			else
				UIkit.notification({message: 'Минимум 3 буквы в имени', status: 'danger', pos: 'top-left'});
		},
		deletePerson(personID) {
			if(this.isReady == false) {
				this.people.splice(personID, 1);
			}
		},
		chuckWho(index) {
			this.saidChuck = index;
		},
		chuckSuper(index) {
			this.whichChuckSuper = index;
		},
		superChuckWho(index) {
			this.saidSuperChuck = index;
		},
		isToHighlight(index) {
			if(index == this.saidChuck) 
				return 'uk-text-primary'
		},
		isToHighlightSuper(index) {
			if(index == this.saidSuperChuck) {
				this.isToShow[index] = false;
				return 'uk-text-primary';
			}
			this.isToShow[index] = true;
		},
		chuck() {
			for (var i = 0; i <= this.people.length - 1; i++) {
				if (this.newPoints[i] == '' || this.newPoints[i] === undefined) {
					this.isChuckErrorArr[i] = true;
				}
				else {
					this.isChuckErrorArr[i] = false;
				}
			}

			if (this.isChuckErrorArr.includes(true)) {
				this.isChuckError = true;
			} 
			else {
				this.isChuckError = false;
			}

			if (this.isChuckError) {
				this.btnClass = '';
				UIkit.notification({message: 'Введите результаты всех игроков', status: 'danger', pos: 'top-left'});
			} 
			else {
				this.minInArr = Math.min(...this.newPoints);
				for (var i = 0; i <= this.newPoints.length - 1; i++) {
					if (this.newPoints[i] == this.minInArr) {
						this.countMin++;
						this.indexMin = i;
					}
				}
				
				if (this.countMin == 1 && this.indexMin == this.saidChuck) {
					if (this.newPoints[this.saidChuck] > 0) this.newPoints[this.saidChuck] = 0;
					for (var i = 0; i <= this.people.length - 1; i++) {
						points = parseInt(this.people[i].points);
						addPoints = parseInt(this.newPoints[i]);
						points += addPoints;
						this.people[i].points = points;
						this.people[i].change = addPoints;
					}
					this.newPoints = [];
					this.countMin = 0;
					this.btnClass = 'uk-modal-close';
					UIkit.notification({message: 'Успешно', pos: 'top-left'});
					this.roundNumber++;	
					this.saidChuck = -1;
					this.saidSuperChuck = -1;
					this.whichChuckSuper = -1;
					this.endOfGame();
				} 
				else if (this.whichChuckSuper != -1) {
					for (var i = 0; i <= this.people.length - 1; i++) {
						points = parseInt(this.people[i].points);
						addPoints = parseInt(this.newPoints[i]);
						points += addPoints;
						this.people[i].points = points;
						this.people[i].change = addPoints;
					}
					this.people[this.saidChuck].points += 50;
					this.people[this.saidChuck].change += 50;
					this.newPoints = [];
					this.countMin = 0;
					this.btnClass = 'uk-modal-close';
					UIkit.notification({message: 'Успешно с суперштрафом', pos: 'top-left'});
					this.roundNumber++;
					this.saidChuck = -1;
					this.saidSuperChuck = -1;
					this.whichChuckSuper = -1;
					this.endOfGame();
				}
				else if (this.countMin > 1) {
					for (var i = 0; i <= this.people.length - 1; i++) {
						points = parseInt(this.people[i].points);
						addPoints = parseInt(this.newPoints[i]);
						points += addPoints;
						this.people[i].points = points;
						this.people[i].change = addPoints;
					}
					this.people[this.saidChuck].points += 30;
					this.people[this.saidChuck].change += 30;
					this.newPoints = [];
					this.countMin = 0;
					this.btnClass = 'uk-modal-close';
					UIkit.notification({message: 'Успешно со штрафом', pos: 'top-left'});
					this.roundNumber++;	
					this.saidChuck = -1;
					this.saidSuperChuck = -1;
					this.whichChuckSuper = -1;
					this.endOfGame();
				}
			}
		},
		superChuck() {
			this.newPoints[this.saidSuperChuck] = -30;
			for (var i = 0; i <= this.people.length - 1; i++) {
				points = parseInt(this.people[i].points);
				addPoints = parseInt(this.newPoints[i]);
				points += addPoints;
				this.people[i].points = points;
				this.people[i].change = addPoints;
			}
			this.newPoints = [];
			this.countMin = 0;
			this.btnClass = 'uk-modal-close';
			UIkit.notification({message: 'Успешно', pos: 'top-left'});
			this.roundNumber++;	
			this.saidChuck = -1;
			this.saidSuperChuck = -1;
			this.whichChuckSuper = -1;
			this.endOfGame();
		},
		endOfGame () {
			for (var i = 0; i <= this.people.length - 1; i++) {
				if (this.people[i].points == this.maxPoints) {
					this.people[i].points -= this.endBonus;
					this.people[i].change -= this.endBonus;
					UIkit.notification({message: 'Игрок ' + this.people[i].name + ' получил бонус: -' + this.endBonus+ ' очков', status: 'success', pos: 'top-left'});
				}
				else if (this.people[i].points > this.maxPoints) {
					this.people.sort(function (a, b) {
					    a.points - b.points || a.name.localeCompare(b.name);
					});
					UIkit.notification('Игра окончена. Победитель: ' + this.people[0].name, 'primary');
					this.gameEnded = true;
				}
			}
		},
		endGame () {
			this.people = [];
			this.nameInput = '';
			this.isReady = false;
			this.maxPoints = 200;
			this.endBonus = 50;
			this.newPoints = [];
			this.btnClass = '';
			this.isChuckErrorArr = [];
			this.isChuckError = false;
			this.saidChuck = -1;
			this.saidSuperChuck = -1;
			this.minInArr = 5000;
			this.countMin = 0;
			this.indexMin = -1;
			this.whichChuckSuper = -1;
			this.isToShow = [];
			this.roundNumber = 0;
			this.gameEnded = false;
		},
		saveSettings () {
			this.endBonus = this.maxPoints / 4;
		},
	},
	computed: {
		sortedPeople () {
			if (this.people.length != 0) {
				return this.people.sort(function (a, b) {
				    return a.points - b.points || a.name.localeCompare(b.name);
				});
			}
		},
	}
}); 