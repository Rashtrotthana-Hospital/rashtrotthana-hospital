
import { Component,OnInit,Input,EventEmitter,Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { MessageService } from 'primeng/api';
import { HttpClient } from '@angular/common/http';
import { throwError } from 'rxjs';
import { catchError, timeout, retry } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

 interface City {
   name: string;
}
@Component({
  selector: 'app-doctor-appointment',
  templateUrl: './doctor-appointment.component.html',
  styleUrls: ['./doctor-appointment.component.css']
})
export class DoctorAppointmentComponent implements OnInit {
  @Input() selectedDoctor: any;
  @Output() close = new EventEmitter<void>();
  availableTimes: { name: string }[] = [];
  slots: {name:string}[] = []; 
  disabledDays: number[] = [];
  minDate: Date = new Date();
  clicked:boolean = true;
  /** an appointment has to be booked at least this many hours before the slot */
  readonly minAdvanceHours = 4;
  /** explains to the patient why today's nearest slots are missing */
  advanceNoticeMsg = '';
  /** 24/7 helpline shown whenever the notice rule blocks a same-day booking */
  readonly emergencyNumber = '89049 43666';
  readonly emergencyTel = '+918904943666';
  contactForm:any = FormGroup;
  doctorid:any;
  subjects = [
    { name: '10:00 - 11:00' },
    { name: '12:00 - 2:00' },
    { name: '15:00 - 17:00' }
  ];
  cities: City[] | undefined;
  date: Date[] | undefined;
  selectedCity: City | undefined;
  // apiUrl:string = 'https://backend-812956739285.us-east4.run.app/api'
  unavailableSlotsForDate: any[] = [];
  // apiUrl:string = 'http://localhost:3000/api'
  // apiUrl:string= 'https://rashtrotthana-backend-812956739285.us-east4.run.app/api'
   apiUrl:string = 'https://docmindsjmrh.imapps.in/api'

  constructor(private fb: FormBuilder, private messageService: MessageService, private http: HttpClient) {}

  ngOnInit() {
    // console.log('selected doctor',this.selectedDoctor)
    this.cities = [
      { name: 'General Medicine' },
      { name: 'Rome' },
      { name: 'London' },
      { name: 'Istanbul' },
      { name: 'Paris' }
    ];
    this.contactForm = this.fb.group({
      // DocMinds stores the prefix on the appointment - keep these values exactly
      // as the admin panel uses them ("Mr." / "Mrs."), including the dot
      prefix: ['Mr.', Validators.required],
      firstName: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[a-zA-Z]+$/)]],
      // lastName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z.\s]*$/)]],
      lastName: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[A-Za-z]+(?: [A-Za-z]+)*$/)
        ]
      ],      
      email: ['', [Validators.required, Validators.email]],
      contactNumber:  ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      time: ['', Validators.required],
      message: ['', Validators.required],
      date_appointment: ['', Validators.required],
    });
    if (this.selectedDoctor && this.selectedDoctor.time) {
      // this.availableTimes = this.selectedDoctor.time.split(',').map((time: string) => ({ name: time }));
    }
    this.setDateConstraints();
  }

  setDateConstraints() {
    if (this.selectedDoctor.date === 'Monday-Saturday') {
      this.disabledDays = [0]; // Disable Sunday (0)
    } else if (this.selectedDoctor.date === 'Friday') {
      this.disabledDays = [0, 1, 2, 3, 4, 6]; // Disable all days except Friday (5)
    } else if (this.selectedDoctor.date === 'Tuesday') {
      this.disabledDays = [0, 1, 5, 3, 4, 6]; // Disable all days except Tuesday (2)
    } else if (this.selectedDoctor.date === 'Wednesday') {
      this.disabledDays = [0, 1, 2, 4, 5, 6]; // Disable all days except Wednesday (3)
    } else if (this.selectedDoctor.date === 'Tuesday and Friday') {
      this.disabledDays = [0, 1, 3, 4, 6]; // Disable all days except Tuesday and Friday
    } else if (this.selectedDoctor.date === 'Tuesday and Thursday') {
      this.disabledDays = [0, 1, 3, 5, 6]; // Disable all days except Tuesday and Thursday
    } 
    else if (this.selectedDoctor.date === 'Monday-Friday') {
      this.disabledDays = [0,6]; // Disable all days except Tuesday and Thursday
    } 
    else if (this.selectedDoctor.date === 'Monday-Thursday') {
      this.disabledDays = [0,5,6]; // Disable all days except Tuesday and Thursday
    }
    else if (this.selectedDoctor.date === 'Sunday-Tuesday') {
      this.disabledDays = [3,4,5,6]; // Disable all days except Tuesday and Thursday
    }
    else if (this.selectedDoctor.date === 'Wednesday and Friday') {
      this.disabledDays = [0, 1, 2, 4, 6]; // Disable all days except Tuesday and Thursday
    }
    else if (this.selectedDoctor.date === 'Sunday'){
      this.disabledDays = [1,2,3,4,5,6];
    } 
    else if(this.selectedDoctor.date === 'Saturday'){
      this.disabledDays = [0,1,2,3,4,5];
    }
    else if(this.selectedDoctor.date === 'Tuesday,Thursday and Saturday'){
      this.disabledDays = [0,1,3,5];
    }
    else if( this.selectedDoctor.date === 'Monday, Wednesday and Saturday'){
      this.disabledDays = [0,2,4,5];
    }
    else if( this.selectedDoctor.date === 'Monday'){
      this.disabledDays = [0,2,3,4,5,6];
    }else if (this.selectedDoctor.date === 'Thursday') {
      this.disabledDays = [0, 1, 2, 3, 5, 6]; // Disable all days except Wednesday (3)
    }else if( this.selectedDoctor.date === 'Monday, Wednesday and Friday'){
      this.disabledDays = [0,2,4,6];
    }
    else {
      this.disabledDays = [];
    }
  }
 // Fetch doctor ID by name
 getDoctorIdByName(doctorName: string): Observable<number | null> {
  return this.http.get<any[]>(`${this.apiUrl}/doctors`).pipe(
    map((doctors) => {
      if (!Array.isArray(doctors)) {
        throw new Error('Invalid response format');
      }
      const doctor = doctors.find((doc) => doc?.name?.toLowerCase() === doctorName.toLowerCase());
      return doctor ? doctor.id : null;
    })
  );
}
getBookedSlots(doctorId: number, date: string): Observable<{ time: string; complete: boolean } []> {
  const bookedSlotsUrl = `${this.apiUrl}/doctors/booked-slots?doctorId=${doctorId}&date=${date}`;
  return this.http.get<{ time: string; complete: boolean } []>(bookedSlotsUrl);
}
getUnavailableDates(doctorId: number): Observable<{ date: string }[]> {
  return this.http.get<{ date: string }[]>(`${this.apiUrl}/doctors/unavailable-dates?doctorId=${doctorId}`);
}
getUnavailableSlots(doctorId: number): Observable<{ [date: string]: string[] }> {
  return this.http.get<{ [date: string]: string[] }>(`${this.apiUrl}/doctors/${doctorId}/unavailableSlots`);
}
getAvailableSlots(doctorId: number, date: string): Observable<any> {
  const availabilityUrl = `${this.apiUrl}/doctors/availability?doctorId=${doctorId}&date=${date}`;
  return this.http.get<any>(availabilityUrl);
}
  generateTimeSlots(startTime: string, endTime: string, slotDuration: number): { name: string }[] {
    const slots: { name: string }[] = [];
    let current = new Date(`1970-01-01T${startTime}`);
    const end = new Date(`1970-01-01T${endTime}`);
  
    while (current < end) {
      const slotStart = this.convertTo12HourFormat(current.toTimeString().substring(0, 5));
      slots.push({ name: slotStart }); // Only add the start time in 12-hour format
      current = new Date(current.getTime() + slotDuration * 60000);
    }
  console.log(slots)
    return slots;
  }
  
  convertTo12HourFormat(time: string): string {
    let [hours, minutes] = time.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
  
    // Convert hours to 12-hour format
    hours = hours % 12;
    hours = hours ? hours : 12; // If hour is 0, set to 12 (for 12 AM/PM)
  
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')} ${period}`;
  }
  

  onDateChange(event: any) {
    const selectedDate = new Date(event);
    const formattedDate = this.formatDate(selectedDate);
    this.getDoctorIdByName(this.selectedDoctor.name).subscribe({
      next: (doctorId) => {
        if (doctorId) {
          this.getAvailableSlots(doctorId, formattedDate).subscribe({
            
            next: (availability) => {
              console.log('Available slots:', availability);
              // this.availableTimes = availableSlots.map((time: string) => ({ name: time }));
              if (availability && availability.availableFrom) {
                        const [start, end] = availability.availableFrom.split('-');
                        const slotDuration = availability.slotDuration;
                        this.availableTimes = this.generateTimeSlots(start, end, slotDuration);
              
                        // Remove any already booked slots for that day
                      
                      } else {
                        this.availableTimes = [];
                      }
  
            }
          });
          
          // Fetch unavailable dates using the doctor ID
          this.getUnavailableDates(doctorId).subscribe({
            next: (unavailableDates) => {
              const unavailableDatesList = unavailableDates.map((entry) => {
                return this.formatDate(new Date(entry.date));
              });

              // Check if the selected date is in the unavailable dates list
              if (unavailableDatesList.includes(formattedDate)) {
                this.messageService.add({
                  severity: 'warn',
                  summary: 'Doctor Unavailable',
                  detail: 'The doctor is not available on the selected date. Please choose another date.',
                });
                this.availableTimes = []; // Clear available times since the doctor is unavailable
                return;
              }

              // If the doctor is available on the selected date, fetch booked slots
              this.getBookedSlots(doctorId, formattedDate).subscribe({
                // next: (bookedSlots) => {
                  
                //   this.filterAvailableTimes(bookedSlots, selectedDate);
                next: (bookedSlots: { time: string; complete: boolean }[]) => {
                  // Define the function before using it
                  const formatSlotIfNeeded = (slot: string): string => {
                    // Determine if the slot is in 12-hour format
                    return slot.includes('AM') || slot.includes('PM') ? slot : this.convertTo12HourFormat(slot);
                  };
                
                  // Filter out the incomplete slots and convert them if needed
                  const nonCompleteBookedSlots = bookedSlots.filter(slot => !slot.complete).map(slot => slot.time);
                  const formattedBookedSlots = nonCompleteBookedSlots.map((bookedSlot) => formatSlotIfNeeded(bookedSlot.split('-')[0]));
              
                  // Use the formatted slots in your filter function
                  this.filterAvailableTimes(formattedBookedSlots, selectedDate);
                },
                error: (error) => {
                  console.error('Error fetching booked slots:', error);
                  this.messageService.add({
                    severity: 'error',
                    summary: 'Error',
                    detail: 'Failed to fetch booked slots.',
                  });
                },
              });
            },
            error: (error) => {
              console.error('Error fetching unavailable dates:', error);
              this.messageService.add({
                severity: 'error',
                summary: 'Error',
                detail: 'Failed to fetch unavailable dates. Please try again later.',
              });
            },
          });
          const date = this.formatDate(selectedDate);
          this.getUnavailableSlots(doctorId).subscribe({
            next:(unavailableSlots: { [date: string]: string[] }) => {
              this.unavailableSlotsForDate = unavailableSlots[date] || [];
              const formatSlotIfNeeded = (slot: string): string => {
                // Determine if the slot is already in 12-hour format
                return slot.includes('AM') || slot.includes('PM') ? slot : this.convertTo12HourFormat(slot);
              };
              // console.log('Unavailable slots:', unavailableSlots);
              this.unavailableSlotsForDate = this.unavailableSlotsForDate.map(slot => formatSlotIfNeeded(slot));

    console.log('Unavailable slots for date:', formattedDate, this.unavailableSlotsForDate);
    
            },
            error: (error) => {
              console.error('Error fetching unavailable slots:', error);
            },
          });
        } else {
          console.warn('Doctor not found');
          this.messageService.add({
            severity: 'warn',
            summary: 'Doctor Not Found',
            detail: 'The selected doctor could not be found. Please select a valid doctor.',
          });
        }
      },
      error: (error) => {
        console.error('Error fetching doctor ID:', error);
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to fetch doctor information. Please try again later.',
        });
      },
    });
  

  }
  filterAvailableTimes(bookedSlots: string[], selectedDate: Date) {
    // let allTimes = this.selectedDoctor.time.split(',').map((time: string) => ({ name: time }));
    this.advanceNoticeMsg = '';

    if (selectedDate.toDateString() === new Date().toDateString()) {
      console.log('availableTime',this.availableTimes)
      // Filter past times if the date is today
      this.availableTimes = this.filterPastTimes(this.availableTimes, selectedDate);
      console.log('availableTime',this.availableTimes)
    }
    // console.log('All times:', allTimes);
    // Filter out the booked times
    console.log('bookedSlots',bookedSlots)
    this.availableTimes = this.availableTimes.filter(
      (timeObj:any) => ((!bookedSlots.includes(timeObj.name) && !this.unavailableSlotsForDate.includes(timeObj.name)))
    );

    
    
    
    console.log('Available times:', this.availableTimes);

  }

  filterPastTimes(times: { name: string }[], selectedDate: Date): { name: string }[] {
    const today = new Date();

    if (selectedDate.toDateString() === today.toDateString()) {
      const currentTimeInMinutes = today.getHours() * 60 + today.getMinutes();
      // a 10:00 AM slot has to be booked by 6:00 AM
      const cutoffInMinutes = currentTimeInMinutes + this.minAdvanceHours * 60;

      const allowed = times.filter(timeObj => this.toMinutes(timeObj.name) >= cutoffInMinutes);

      // slots still ahead of us, but too close to book - worth explaining
      const tooSoon = times.filter(timeObj => {
        const minutes = this.toMinutes(timeObj.name);
        return minutes > currentTimeInMinutes && minutes < cutoffInMinutes;
      }).length;

      if (!allowed.length) {
        this.advanceNoticeMsg =
          `No more slots can be booked for today. Appointments need at least ${this.minAdvanceHours} hours' notice, so please choose another date.`;
      } else if (tooSoon) {
        this.advanceNoticeMsg =
          `Appointments need at least ${this.minAdvanceHours} hours' notice, so today's next ${tooSoon} slot${tooSoon === 1 ? '' : 's'} ${tooSoon === 1 ? 'is' : 'are'} no longer available.`;
      }

      return allowed;
    }

    return times;
  }

  /** "10:30 AM" -> minutes since midnight */
  private toMinutes(slotLabel: string): number {
    const [time, period] = slotLabel.split(' ');
    let [hour, minute] = time.split(':').map(Number);

    // Convert 12-hour time to 24-hour equivalent
    if (period === 'PM' && hour !== 12) {
      hour += 12;
    } else if (period === 'AM' && hour === 12) {
      hour = 0; // Handle 12 AM as midnight
    }

    return hour * 60 + minute;
  }

  /** false when the chosen slot is today and less than minAdvanceHours away */
  hasEnoughNotice(dateValue: any, slotLabel: string): boolean {
    if (!dateValue || !slotLabel) { return true; }

    const chosen = new Date(dateValue);
    const now = new Date();
    if (chosen.toDateString() !== now.toDateString()) { return true; }

    const nowInMinutes = now.getHours() * 60 + now.getMinutes();
    return this.toMinutes(slotLabel) >= nowInMinutes + this.minAdvanceHours * 60;
  }
  

  formatDate(date: Date): string {
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return `${year}-${month}-${day}`;
  }
  onSubmit(): void {
    if (this.contactForm.valid) {
      // the slot list already hides these, but the form may have been open a while
      if (!this.hasEnoughNotice(this.contactForm.value.date_appointment, this.contactForm.value.time?.name)) {
        this.messageService.add({
          severity: 'warn',
          summary: 'Too close to the appointment time',
          detail: `Appointments need at least ${this.minAdvanceHours} hours' notice. Please choose a later slot, or call ${this.emergencyNumber} for an emergency or an urgent visit today.`,
        });
        return;
      }

      this.clicked = false;
      const dateObj = this.contactForm.value.date_appointment;
      const appointmentDate = dateObj ? this.formatDate(new Date(dateObj)) : '';
      const firstName = this.contactForm.value.firstName;
      const lastName = this.contactForm.value.lastName;
      this.contactForm.value.contactNumber.startsWith('91') ? this.contactForm.value.contactNumber : '91' + this.contactForm.value.contactNumber;
      const prefix = this.contactForm.value.prefix;
      // Combine first and last names
      const patientName = `${firstName} ${lastName}`;
      const emailParams = {
        doctorName: this.selectedDoctor.name,
        doctorDesignation: this.selectedDoctor.desgination,
        // the email template prints patientName, so the prefix rides along with it
        patientName: `${prefix} ${patientName}`,
        patientEmail: this.contactForm.value.email,
        patientContact: this.contactForm.value.contactNumber,
        appointmentTime: this.contactForm.value.time.name,
        appointmentDate: appointmentDate,
        message: this.contactForm.value.message
      };
      const emailRequest = {
        to: 'patientservices@rashtrotthanahospital.com',
        status: 'frontoffice',
        appointmentDetails: emailParams,
      };

      // Fetch the doctor ID by name
      this.http.post(`${this.apiUrl}/email/send-email`, emailRequest)
              .subscribe({
                next: (emailResponse) => {
                  console.log('Email sent successfully:', emailResponse);
                },
                error: (emailError) => {
                  console.error('Error sending email:', emailError);
                },
              });

  this.http.get<any[]>(`${this.apiUrl}/doctors`)
      .subscribe({
        next: (doctors) => {
          if (!Array.isArray(doctors)) {
            throw new Error('Invalid response format');
          }

          const doctor = doctors.find((doc) => {
            if (doc && doc.name) {
              return doc.name.toLowerCase() === this.selectedDoctor.name.toLowerCase();
            }
            return false;
          });

          if (!doctor) {
            console.warn('Doctor not found');
            throw new Error('Doctor not found');
          }

          const doctorId = doctor.id;
          const doctorNumber = doctor.phoneNumber;

          // Prepare appointment data
          // console.log('contact', this.contactForm.value);
          const appointmentData = {
            patientName: patientName,
            // DocMinds keeps the prefix in its own column, so the name stays plain
            prefix: prefix,
            // the admin panel derives gender from the prefix the same way
            gender: prefix === 'Mrs.' ? 'Female' : 'Male',
            phoneNumber: this.contactForm.value.contactNumber,
            email: this.contactForm.value.email,
            doctorName: this.selectedDoctor.name,
            department: Array.isArray(this.selectedDoctor.speciality)
            ? this.selectedDoctor.speciality.join(', ')
            : this.selectedDoctor.speciality, // Convert array to string if necessary, // Assuming `speciality` is the department
            date: appointmentDate,
            time: this.contactForm.value.time.name,
            requestVia: 'Online',
            status: 'pending',
            smsSent: false,
            emailSent: false,
            doctorId: doctorId,
          };
                // Reset the form and close dialog after the appointment has been successfully saved
                this.contactForm.reset();
                this.closeDialog();
                this.messageService.add({
                  severity: 'success',
                  summary: 'Success',
                  detail: 'Thank you, we have received your request and will get back to you shortly.',
                });
          // Make the POST request to create the appointment
          this.http.post<any>(`${this.apiUrl}/appointments`, appointmentData)
            .subscribe({
              next: (appointmentResult) => {
                console.log('Appointment successfully created:', appointmentResult);

                // Show success message to the user
      
              },
              error: (appointmentError) => {
                console.error('Error creating appointment:', appointmentError);
              }
            });

            const appointmentDetails ={
              // patientName: patientName,
              // doctorName: this.selectedDoctor ? this.selectedDoctor.name : '',
              // date: appointmentDate,
              // time: this.contactForm.value.time?.name,
              // doctorPhoneNumber: doctorNumber,
              // patientPhoneNumber: this.contactForm.value.contactNumber,
              ...appointmentData,
              patientPhoneNumber:'91'+ appointmentData.phoneNumber,
              doctorPhoneNumber:doctorNumber,
              status: 'received'
            }
            // console.log("appointmentDetails",appointmentDetails)
            this.http.post(`${this.apiUrl}/whatsapp/send`, appointmentDetails)
            .subscribe({
              next: (whatsappResponse) => {
                console.log('WhatsApp message sent:', whatsappResponse);
              },
              error: (whatsappError) => {
                console.error('Error sending WhatsApp message:', whatsappError);
              },
            });
            // this.http.post(`${this.apiUrl}/sms/send-sms`, appointmentDetails)
            // .subscribe({
            //   next: (smsResponse) => {
            //     console.log('SMS message sent:');
            //   },
            //   error: (whatsappError) => {
            //     console.error('Error sending WhatsApp message:', whatsappError);
            //   },
            // });
            
            this.http.post(`${this.apiUrl}/email/send-email`, emailRequest)
              .subscribe({
                next: (emailResponse) => {
                  console.log('Email sent successfully:', emailResponse);
                },
                error: (emailError) => {
                  console.error('Error sending email:', emailError);
                },
              });
        },
        error: (doctorError) => {
          console.error('Error fetching doctors:', doctorError);
        }
      });
  }
  



  
}

get f(): { [key: string]: AbstractControl } {
  return this.contactForm.controls;
}
closeDialog(): void {
  this.close.emit();
}
}