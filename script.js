class RouteFilmsChatbot {
    constructor() {
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInputContainer = document.getElementById('chatInputContainer');
        this.chatButtons = document.getElementById('chatButtons');
        this.calendarContainer = document.getElementById('calendarContainer');
        this.messageInput = document.getElementById('messageInput');
        this.sendButton = document.getElementById('sendButton');
        
        this.currentStep = 'start';
        this.userData = {};
        this.serviceData = {};
        this.selectedDate = null;
        
        this.photoCategories = {
            'ensaio_fotografico': {
                name: 'Ensaio Fotográfico',
                options: {
                    'opcao1': {
                        name: 'Opção 1',
                        photos: 10,
                        duration: '1h',
                        outfits: 1,
                        price: 'R$ 200,00',
                        extraPhoto: 'R$ 10,00'
                    },
                    'opcao2': {
                        name: 'Opção 2',
                        photos: 20,
                        duration: '1:30h',
                        outfits: 2,
                        price: 'R$ 300,00',
                        extraPhoto: 'R$ 10,00'
                    }
                }
            },
            'ensaio_profissional': {
                name: 'Ensaio Profissional',
                options: {
                    'opcao1': {
                        name: 'Opção 1',
                        photos: 15,
                        duration: '1h',
                        outfits: 1,
                        price: 'R$ 250,00',
                        extraPhoto: 'R$ 10,00'
                    },
                    'opcao2': {
                        name: 'Opção 2',
                        photos: 25,
                        duration: '2:00h',
                        outfits: 3,
                        price: 'R$ 370,00',
                        extraPhoto: 'R$ 10,00'
                    }
                }
            },
            'formatura': {
                name: 'Formatura',
                options: {
                    'cerimonia': {
                        name: 'Cerimônia',
                        students: 'Até 30 alunos',
                        duration: '3:00h',
                        price: 'R$ 800,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    'completa': {
                        name: 'Cerimônia e Festa',
                        students: 'Até 30 alunos',
                        duration: '5:00h',
                        price: 'R$ 1.200,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    }
                }
            },
            'aniversario': {
                name: 'Aniversário',
                options: {
                    '3h': {
                        name: 'Cobertura Completa (3:30h)',
                        duration: '3:30h',
                        price: 'R$ 650,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    '5h': {
                        name: 'Cobertura Completa (5:00h)',
                        duration: '5:00h',
                        price: 'R$ 850,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    }
                }
            },
            'show': {
                name: 'Show',
                options: {
                    '3h': {
                        name: 'Cobertura Completa (3:00h)',
                        duration: '3:00h',
                        price: 'R$ 600,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    '4h': {
                        name: 'Cobertura Completa (4:00h)',
                        duration: '4:00h',
                        price: 'R$ 750,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    }
                }
            },
            'casamento': {
                name: 'Casamento',
                options: {
                    'civil': {
                        name: 'Civil',
                        duration: 'Até 2:00h',
                        price: 'R$ 700,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    'cerimonia': {
                        name: 'Cerimônia',
                        duration: 'Até 2:30h',
                        price: 'R$ 900,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    'completo': {
                        name: 'Cerimônia e Recepção',
                        duration: '3:30h',
                        price: 'R$ 1.300,00',
                        photos: 'Ilimitada',
                        delivery: 'Fotos digitais'
                    },
                    'pacote': {
                        name: 'Pacote Completo',
                        duration: 'Pré-casamento + Cerimônia + 1:30h festa',
                        price: 'R$ 1.600,00',
                        photos: '15 fotos ensaio pré + Cerimônia e festa ilimitada',
                        delivery: 'Fotos digitais'
                    }
                }
            },
            'pacote_personalizado': {
                name: 'Pacote personalizado',
                options: {
                    'personalizado': {
                        name: 'Personalizado',
                        description: 'Descreva seu serviço personalizado',
                        price: 'A consultar'
                    }
                }
            }
        };
        
        this.init();
    }
    
    init() {
        this.sendButton.addEventListener('click', () => this.sendMessage());
        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
        
        this.startChat();
    }
    
    startChat() {
        setTimeout(() => {
            this.addBotMessage("Olá, sou assistente virtual da Route Films e vou fazer seu orçamento.");
            setTimeout(() => {
                this.addBotMessage("Primeiro digite seu nome:");
                this.enableInput();
                this.currentStep = 'get_name';
            }, 1000);
        }, 500);
    }
    
    addBotMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        messageDiv.innerHTML = `
            <div class="message-content">
                ${message}
            </div>
        `;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    addUserMessage(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.innerHTML = `
            <div class="message-content">
                ${message}
            </div>
        `;
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }
    
    addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot';
        typingDiv.id = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
        
        return typingDiv;
    }
    
    removeTypingIndicator() {
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
    }
    
    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
    
    enableInput() {
        this.messageInput.disabled = false;
        this.sendButton.disabled = false;
        this.messageInput.focus();
        this.hideButtons();
    }
    
    disableInput() {
        this.messageInput.disabled = true;
        this.sendButton.disabled = true;
        this.messageInput.value = '';
    }
    
    showButtons(buttons) {
        this.chatButtons.innerHTML = '';
        buttons.forEach(button => {
            const buttonElement = document.createElement('button');
            buttonElement.className = 'option-button';
            buttonElement.textContent = button.text;
            buttonElement.addEventListener('click', () => button.action());
            this.chatButtons.appendChild(buttonElement);
        });
        this.chatButtons.classList.remove('hidden');
        this.disableInput();
    }
    
    hideButtons() {
        this.chatButtons.classList.add('hidden');
        this.chatButtons.innerHTML = '';
    }
    
    showCalendar() {
        this.disableInput();
        this.hideButtons();
        this.calendarContainer.classList.remove('hidden');
        this.renderCalendar();
    }
    
    hideCalendar() {
        this.calendarContainer.classList.add('hidden');
        this.calendarContainer.innerHTML = '';
    }
    
    renderCalendar() {
        const today = new Date();
        const currentMonth = today.getMonth();
        const currentYear = today.getFullYear();
        const maxDate = new Date(today.getFullYear() + 2, today.getMonth(), today.getDate());
        
        this.calendarContainer.innerHTML = `
            <div class="calendar">
                <div class="calendar-header">
                    <button class="calendar-nav" id="prevMonth">‹</button>
                    <div class="calendar-month-year" id="monthYear"></div>
                    <button class="calendar-nav" id="nextMonth">›</button>
                </div>
                <div class="calendar-grid" id="calendarGrid"></div>
                <div class="calendar-actions">
                    <button class="calendar-confirm-btn" id="confirmDate" disabled>Confirmar</button>
                    <button class="calendar-cancel-btn" id="cancelDate">Cancelar</button>
                </div>
            </div>
        `;
        
        this.currentCalendarMonth = currentMonth;
        this.currentCalendarYear = currentYear;
        this.minDate = today;
        this.maxDate = maxDate;
        
        this.updateCalendarDisplay();
        this.attachCalendarEvents();
    }
    
    updateCalendarDisplay() {
        const monthNames = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];
        
        const dayNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        
        const monthYearElement = document.getElementById('monthYear');
        const calendarGrid = document.getElementById('calendarGrid');
        const prevButton = document.getElementById('prevMonth');
        const nextButton = document.getElementById('nextMonth');
        
        monthYearElement.textContent = `${monthNames[this.currentCalendarMonth]} ${this.currentCalendarYear}`;
        
        // Check if navigation should be disabled
        const currentDate = new Date(this.currentCalendarYear, this.currentCalendarMonth, 1);
        const minMonthYear = new Date(this.minDate.getFullYear(), this.minDate.getMonth(), 1);
        const maxMonthYear = new Date(this.maxDate.getFullYear(), this.maxDate.getMonth(), 1);
        
        prevButton.disabled = currentDate <= minMonthYear;
        nextButton.disabled = currentDate >= maxMonthYear;
        
        // Clear grid
        calendarGrid.innerHTML = '';
        
        // Add day headers
        dayNames.forEach(day => {
            const dayHeader = document.createElement('div');
            dayHeader.className = 'calendar-day-header';
            dayHeader.textContent = day;
            calendarGrid.appendChild(dayHeader);
        });
        
        // Get first day of month and number of days
        const firstDay = new Date(this.currentCalendarYear, this.currentCalendarMonth, 1);
        const lastDay = new Date(this.currentCalendarYear, this.currentCalendarMonth + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();
        
        // Add empty cells for days before month starts
        for (let i = 0; i < startingDayOfWeek; i++) {
            const emptyDay = document.createElement('div');
            emptyDay.className = 'calendar-day other-month';
            calendarGrid.appendChild(emptyDay);
        }
        
        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            dayElement.textContent = day;
            
            const currentDate = new Date(this.currentCalendarYear, this.currentCalendarMonth, day);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            currentDate.setHours(0, 0, 0, 0);
            
            // Check if day is today
            if (currentDate.getTime() === today.getTime()) {
                dayElement.classList.add('today');
            }
            
            // Check if day is available (within range)
            if (currentDate >= this.minDate && currentDate <= this.maxDate) {
                dayElement.classList.add('available');
                dayElement.addEventListener('click', () => this.selectDate(currentDate));
            } else {
                dayElement.classList.add('disabled');
            }
            
            calendarGrid.appendChild(dayElement);
        }
    }
    
    attachCalendarEvents() {
        const prevButton = document.getElementById('prevMonth');
        const nextButton = document.getElementById('nextMonth');
        const confirmButton = document.getElementById('confirmDate');
        const cancelButton = document.getElementById('cancelDate');
        
        prevButton.addEventListener('click', () => {
            if (this.currentCalendarMonth === 0) {
                this.currentCalendarMonth = 11;
                this.currentCalendarYear--;
            } else {
                this.currentCalendarMonth--;
            }
            this.updateCalendarDisplay();
        });
        
        nextButton.addEventListener('click', () => {
            if (this.currentCalendarMonth === 11) {
                this.currentCalendarMonth = 0;
                this.currentCalendarYear++;
            } else {
                this.currentCalendarMonth++;
            }
            this.updateCalendarDisplay();
        });
        
        confirmButton.addEventListener('click', () => {
            if (this.selectedDate) {
                this.confirmDateSelection();
            }
        });
        
        cancelButton.addEventListener('click', () => {
            this.cancelDateSelection();
        });
    }
    
    selectDate(date) {
        // Remove previous selection
        const previousSelected = this.calendarContainer.querySelector('.calendar-day.selected');
        if (previousSelected) {
            previousSelected.classList.remove('selected');
        }
        
        // Add selection to clicked day
        const dayElements = this.calendarContainer.querySelectorAll('.calendar-day.available');
        dayElements.forEach(dayEl => {
            if (parseInt(dayEl.textContent) === date.getDate()) {
                dayEl.classList.add('selected');
            }
        });
        
        this.selectedDate = date;
        document.getElementById('confirmDate').disabled = false;
    }
    
    confirmDateSelection() {
        if (this.selectedDate) {
            const formattedDate = this.formatDate(this.selectedDate);
            this.serviceData.date = formattedDate;
            
            this.addUserMessage(formattedDate);
            this.hideCalendar();
            
            const typing = this.addTypingIndicator();
            
            setTimeout(() => {
                this.removeTypingIndicator();
                
                if (this.currentStep === 'get_video_date') {
                    this.addBotMessage("Qual horário de início?");
                    this.currentStep = 'get_video_start_time';
                    this.enableInput();
                } else if (this.currentStep === 'get_photo_date') {
                    this.addBotMessage("Qual horário de início?");
                    this.currentStep = 'get_photo_start_time';
                    this.enableInput();
                }
            }, 1000);
        }
    }
    
    cancelDateSelection() {
        this.hideCalendar();
        this.selectedDate = null;
        
        // Return to previous step based on current flow
        if (this.currentStep === 'get_video_date') {
            this.showServiceOptions();
        } else if (this.currentStep === 'get_photo_date') {
            this.showPhotoCategoryOptions();
        }
    }
    
    formatDate(date) {
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }
    
    sendMessage() {
        const message = this.messageInput.value.trim();
        if (!message) return;
        
        this.addUserMessage(message);
        this.disableInput();
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.processMessage(message);
        }, 1000);
    }
    
    processMessage(message) {
        switch (this.currentStep) {
            case 'get_name':
                this.userData.name = message;
                this.addBotMessage("Selecione para qual serviço deseja orçamento:");
                this.showServiceOptions();
                break;
                
            case 'get_video_start_time':
                this.serviceData.startTime = message;
                this.addBotMessage("Qual horário de término?");
                this.currentStep = 'get_video_end_time';
                this.enableInput();
                break;
                
            case 'get_video_end_time':
                this.serviceData.endTime = message;
                this.addBotMessage("Qual local da cobertura?");
                this.currentStep = 'get_video_location';
                this.enableInput();
                break;
                
            case 'get_video_location':
                this.serviceData.location = message;
                this.addBotMessage("Escreva mais detalhes sobre o serviço solicitado:");
                this.currentStep = 'get_video_details';
                this.enableInput();
                break;
                
            case 'get_video_details':
                this.serviceData.details = message;
                this.showVideoSummary();
                break;
                
            case 'get_photo_start_time':
                this.serviceData.startTime = message;
                this.addBotMessage("Qual o local da cobertura?");
                this.currentStep = 'get_photo_location';
                this.enableInput();
                break;
                
            case 'get_photo_location':
                this.serviceData.location = message;
                this.showPhotoSummary();
                break;
                
            case 'get_custom_description':
                this.serviceData.customDescription = message;
                this.showCustomPackageSummary();
                break;
        }
    }
    
    showServiceOptions() {
        const buttons = [
            {
                text: 'VÍDEO',
                action: () => this.selectService('video')
            },
            {
                text: 'FOTO',
                action: () => this.selectService('photo')
            },
            {
                text: 'AUDIOVISUAL',
                action: () => this.selectService('audiovisual')
            }
        ];
        this.showButtons(buttons);
    }
    
    selectService(service) {
        this.userData.service = service;
        this.addUserMessage(service.toUpperCase());
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            if (service === 'video' || service === 'audiovisual') {
                this.addBotMessage("Selecione a data da cobertura:");
                this.currentStep = 'get_video_date';
                this.showCalendar();
            } else if (service === 'photo') {
                this.addBotMessage("Escolha uma das opções para cobertura fotográfica:");
                this.showPhotoCategoryOptions();
            }
        }, 1000);
    }
    
    showPhotoCategoryOptions() {
        const buttons = [];
        
        for (const [categoryKey, category] of Object.entries(this.photoCategories)) {
            buttons.push({
                text: category.name,
                action: () => this.selectPhotoCategory(categoryKey)
            });
        }
        
        this.showButtons(buttons);
    }
    
    selectPhotoCategory(categoryKey) {
        this.serviceData.selectedCategory = categoryKey;
        const category = this.photoCategories[categoryKey];
        
        this.addUserMessage(category.name);
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage(`Escolha uma opção de ${category.name.toLowerCase()}:`);
            this.showPhotoPackageOptions(categoryKey);
        }, 1000);
    }
    
    showPhotoPackageOptions(categoryKey) {
        const category = this.photoCategories[categoryKey];
        const buttons = [];
        
        for (const [optionKey, option] of Object.entries(category.options)) {
            let buttonText = `${option.name}`;
            if (option.photos) {
                buttonText += ` (${option.photos} fotos)`;
            }
            
            buttons.push({
                text: buttonText,
                action: () => this.selectPhotoPackage(categoryKey, optionKey)
            });
        }
        
        this.showButtons(buttons);
    }
    
    selectPhotoPackage(categoryKey, optionKey) {
        this.serviceData.category = categoryKey;
        this.serviceData.option = optionKey;
        this.serviceData.packageInfo = this.photoCategories[categoryKey].options[optionKey];
        
        const category = this.photoCategories[categoryKey];
        const option = this.serviceData.packageInfo;
        
        this.addUserMessage(`${category.name} - ${option.name}`);
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            // Verificar se é pacote personalizado
            if (categoryKey === 'pacote_personalizado') {
                this.addBotMessage("Descreva detalhadamente o serviço fotográfico que você deseja:");
                this.currentStep = 'get_custom_description';
                this.enableInput();
                return;
            }
            
            let packageDetails = `<strong>📦 DETALHES DO PACOTE:</strong><br><br>`;
            packageDetails += `<strong>Pacote:</strong> ${category.name} - ${option.name}<br>`;
            
            if (option.photos) {
                packageDetails += `<strong>Fotos:</strong> ${option.photos} fotos digitais<br>`;
            }
            if (option.duration) {
                packageDetails += `<strong>Duração:</strong> ${option.duration}<br>`;
            }
            if (option.outfits) {
                packageDetails += `<strong>Trocas de roupa:</strong> ${option.outfits}<br>`;
            }
            if (option.students) {
                packageDetails += `<strong>Alunos:</strong> ${option.students}<br>`;
            }
            if (option.delivery) {
                packageDetails += `<strong>Entrega:</strong> ${option.delivery}<br>`;
            }
            if (option.extraPhoto) {
                packageDetails += `<strong>Foto extra:</strong> ${option.extraPhoto}<br>`;
            }
            
            packageDetails += `<br><strong>💰 VALOR:</strong> ${option.price}`;
            
            this.addBotMessage(packageDetails);
            
            const buttons = [
                {
                    text: 'Avançar',
                    action: () => this.proceedWithPhotoPackage()
                },
                {
                    text: 'Escolher outro',
                    action: () => this.showPhotoCategoryOptions()
                }
            ];
            this.showButtons(buttons);
        }, 1000);
    }
    
    proceedWithPhotoPackage() {
        this.addUserMessage('Avançar');
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage("Selecione a data da cobertura:");
            this.currentStep = 'get_photo_date';
            this.showCalendar();
        }, 1000);
    }
    
    calculateDuration(startTime, endTime) {
        const start = this.parseTime(startTime);
        const end = this.parseTime(endTime);
        
        if (!start || !end) return "Não foi possível calcular";
        
        let duration = end - start;
        if (duration < 0) duration += 24 * 60; // Handle overnight events
        
        const hours = Math.floor(duration / 60);
        const minutes = duration % 60;
        
        if (minutes === 0) {
            return `${hours}h`;
        } else {
            return `${hours}h${minutes.toString().padStart(2, '0')}min`;
        }
    }
    
    parseTime(timeStr) {
        const regex = /(\d{1,2}):?(\d{0,2})\s*(h|am|pm)?/i;
        const match = timeStr.match(regex);
        
        if (!match) return null;
        
        let hours = parseInt(match[1]);
        let minutes = parseInt(match[2]) || 0;
        
        if (match[3] && match[3].toLowerCase() === 'pm' && hours !== 12) {
            hours += 12;
        } else if (match[3] && match[3].toLowerCase() === 'am' && hours === 12) {
            hours = 0;
        }
        
        return hours * 60 + minutes;
    }
    
    showVideoSummary() {
        const duration = this.calculateDuration(this.serviceData.startTime, this.serviceData.endTime);
        
        const summary = `
            <strong>📋 RESUMO DO SERVIÇO</strong><br><br>
            <strong>Cliente:</strong> ${this.userData.name}<br>
            <strong>Serviço:</strong> ${this.userData.service.toUpperCase()}<br>
            <strong>Data:</strong> ${this.serviceData.date}<br>
            <strong>Horário:</strong> ${this.serviceData.startTime} às ${this.serviceData.endTime}<br>
            <strong>Duração:</strong> ${duration}<br>
            <strong>Local:</strong> ${this.serviceData.location}<br>
            <strong>Detalhes:</strong> ${this.serviceData.details}<br><br>
            <strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.<br><br>
            As informações estão corretas?
        `;
        
        this.addBotMessage(summary);
        
        const buttons = [
            {
                text: 'Está correto',
                action: () => this.confirmVideoService()
            },
            {
                text: 'Alterar',
                action: () => this.restartVideoQuestions()
            }
        ];
        this.showButtons(buttons);
    }
    
    showPhotoSummary() {
        const packageInfo = this.serviceData.packageInfo;
        const category = this.photoCategories[this.serviceData.category];
        
        let summary = `
            <strong>📋 RESUMO DO SERVIÇO</strong><br><br>
            <strong>Cliente:</strong> ${this.userData.name}<br>
            <strong>Serviço:</strong> FOTOGRAFIA<br>
            <strong>Pacote:</strong> ${category.name} - ${packageInfo.name}<br>
            <strong>Data:</strong> ${this.serviceData.date}<br>
            <strong>Horário:</strong> ${this.serviceData.startTime}<br>
            <strong>Local:</strong> ${this.serviceData.location}<br><br>
            <strong>📦 DETALHES DO PACOTE:</strong><br>
        `;
        
        if (packageInfo.photos) {
            summary += `<strong>Fotos:</strong> ${packageInfo.photos} fotos digitais<br>`;
        }
        if (packageInfo.duration) {
            summary += `<strong>Duração:</strong> ${packageInfo.duration}<br>`;
        }
        if (packageInfo.outfits) {
            summary += `<strong>Trocas de roupa:</strong> ${packageInfo.outfits}<br>`;
        }
        if (packageInfo.students) {
            summary += `<strong>Alunos:</strong> ${packageInfo.students}<br>`;
        }
        if (packageInfo.delivery) {
            summary += `<strong>Entrega:</strong> ${packageInfo.delivery}<br>`;
        }
        if (packageInfo.extraPhoto) {
            summary += `<strong>Foto extra:</strong> ${packageInfo.extraPhoto}<br>`;
        }
        
        summary += `<br><strong>💰 VALOR:</strong> ${packageInfo.price}<br><br>`;
        summary += `<strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.`;
        
        this.addBotMessage(summary);
        
        const buttons = [
            {
                text: 'CONFIRMAR OPÇÃO',
                action: () => this.confirmPhotoService()
            },
            {
                text: 'ESCOLHER OUTRA OPÇÃO',
                action: () => this.showPhotoCategoryOptions()
            }
        ];
        this.showButtons(buttons);
    }
    
    showCustomPackageSummary() {
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            let summary = `<strong>📦 RESUMO DO SERVIÇO PERSONALIZADO:</strong><br><br>`;
            summary += `<strong>Cliente:</strong> ${this.userData.name}<br>`;
            summary += `<strong>Serviço:</strong> Pacote personalizado<br>`;
            summary += `<strong>Descrição:</strong> ${this.serviceData.customDescription}<br><br>`;
            summary += `<strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.`;
            
            this.addBotMessage(summary);
            
            const buttons = [
                {
                    text: 'Está correto',
                    action: () => this.confirmCustomPackage()
                },
                {
                    text: 'Alterar',
                    action: () => this.alterCustomPackage()
                }
            ];
            this.showButtons(buttons);
        }, 1000);
    }
    
    confirmCustomPackage() {
        this.addUserMessage('Está correto');
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            const finalSummary = `
                <strong>✅ SOLICITAÇÃO CONFIRMADA</strong><br><br>
                <strong>Cliente:</strong> ${this.userData.name}<br>
                <strong>Serviço:</strong> Pacote personalizado<br>
                <strong>Descrição:</strong> ${this.serviceData.customDescription}<br><br>
                <strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.
            `;
            
            this.addBotMessage(finalSummary);
            
            const buttons = [
                {
                    text: 'ENVIAR COTAÇÃO',
                    action: () => this.sendToWhatsApp('custom')
                }
            ];
            this.showButtons(buttons);
        }, 1000);
    }
    
    alterCustomPackage() {
        this.addUserMessage('Alterar');
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage("Descreva detalhadamente o serviço fotográfico que você deseja:");
            this.currentStep = 'get_custom_description';
            this.enableInput();
        }, 1000);
    }
    
    confirmVideoService() {
        this.addUserMessage('Está correto');
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            const duration = this.calculateDuration(this.serviceData.startTime, this.serviceData.endTime);
            
            const finalSummary = `
                <strong>✅ SOLICITAÇÃO CONFIRMADA</strong><br><br>
                <strong>Cliente:</strong> ${this.userData.name}<br>
                <strong>Serviço:</strong> ${this.userData.service.toUpperCase()}<br>
                <strong>Data:</strong> ${this.serviceData.date}<br>
                <strong>Horário:</strong> ${this.serviceData.startTime} às ${this.serviceData.endTime}<br>
                <strong>Duração:</strong> ${duration}<br>
                <strong>Local:</strong> ${this.serviceData.location}<br>
                <strong>Detalhes:</strong> ${this.serviceData.details}<br><br>
                <strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.<br><br>
                Clique no botão abaixo para enviar sua cotação:
            `;
            
            this.addBotMessage(finalSummary);
            
            const buttons = [
                {
                    text: 'ENVIAR COTAÇÃO',
                    action: () => this.sendToWhatsApp('video')
                }
            ];
            this.showButtons(buttons);
        }, 1000);
    }
    
    confirmPhotoService() {
        this.addUserMessage('CONFIRMAR OPÇÃO');
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            
            const packageInfo = this.serviceData.packageInfo;
            const category = this.photoCategories[this.serviceData.category];
            
            let finalSummary = `
                <strong>✅ SOLICITAÇÃO CONFIRMADA</strong><br><br>
                <strong>Cliente:</strong> ${this.userData.name}<br>
                <strong>Serviço:</strong> FOTOGRAFIA<br>
                <strong>Pacote:</strong> ${category.name} - ${packageInfo.name}<br>
                <strong>Data:</strong> ${this.serviceData.date}<br>
                <strong>Horário:</strong> ${this.serviceData.startTime}<br>
                <strong>Local:</strong> ${this.serviceData.location}<br>
                <strong>Valor:</strong> ${packageInfo.price}<br><br>
                <strong>⚠️ ATENÇÃO:</strong> Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.<br><br>
                Clique no botão abaixo para enviar sua cotação:
            `;
            
            this.addBotMessage(finalSummary);
            
            const buttons = [
                {
                    text: 'ENVIAR COTAÇÃO',
                    action: () => this.sendToWhatsApp('photo')
                }
            ];
            this.showButtons(buttons);
        }, 1000);
    }
    
    restartVideoQuestions() {
        this.addUserMessage('Alterar');
        this.serviceData = {};
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage("Vamos refazer as informações. Selecione a data da cobertura:");
            this.currentStep = 'get_video_date';
            this.showCalendar();
        }, 1000);
    }
    
    sendToWhatsApp(serviceType) {
        this.addUserMessage('ENVIAR COTAÇÃO');
        
        let message = `*SOLICITAÇÃO DE ORÇAMENTO - ROUTE FILMS*\n\n`;
        message += `*Cliente:* ${this.userData.name}\n`;
        
        if (serviceType === 'video') {
            message += `*Serviço:* ${this.userData.service.toUpperCase()}\n`;
            const duration = this.calculateDuration(this.serviceData.startTime, this.serviceData.endTime);
            message += `*Data:* ${this.serviceData.date}\n`;
            message += `*Horário:* ${this.serviceData.startTime} às ${this.serviceData.endTime}\n`;
            message += `*Duração:* ${duration}\n`;
            message += `*Local:* ${this.serviceData.location}\n`;
            message += `*Detalhes:* ${this.serviceData.details}`;
        } else if (serviceType === 'photo') {
            message += `*Serviço:* ${this.userData.service.toUpperCase()}\n`;
            const packageInfo = this.serviceData.packageInfo;
            const category = this.photoCategories[this.serviceData.category];
            message += `*Pacote:* ${category.name} - ${packageInfo.name}\n`;
            message += `*Data:* ${this.serviceData.date}\n`;
            message += `*Horário:* ${this.serviceData.startTime}\n`;
            message += `*Local:* ${this.serviceData.location}\n`;
            message += `*Valor:* ${packageInfo.price}`;
        } else if (serviceType === 'custom') {
            message += `*Serviço:* PACOTE PERSONALIZADO\n`;
            message += `*Descrição:* ${this.serviceData.customDescription}`;
        }
        
        message += `\n\n⚠️ *ATENÇÃO:* Disponibilidade de data e horário a ser consultados. Valor de transporte pode ser cobrado à parte.`;
        
        const whatsappUrl = `https://wa.me/5531983170706?text=${encodeURIComponent(message)}`;
        
        const typing = this.addTypingIndicator();
        
        setTimeout(() => {
            this.removeTypingIndicator();
            this.addBotMessage("Perfeito! Redirecionando você para o WhatsApp para finalizar sua cotação...");
            
            setTimeout(() => {
                window.open(whatsappUrl, '_blank');
                this.addBotMessage("Obrigado por escolher a Route Films! Em breve entraremos em contato. 📸✨");
            }, 2000);
        }, 1000);
    }
}

// Inicializar o chatbot quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new RouteFilmsChatbot();
});

