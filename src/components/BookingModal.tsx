
import React, { useState } from 'react';
import { X, Calendar, Clock, CreditCard, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

const BookingModal = ({ isOpen, onClose, mentor }) => {
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const { toast } = useToast();

  const availableSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const dates = [
    { date: '2024-01-15', day: 'Mon', dayNumber: '15' },
    { date: '2024-01-16', day: 'Tue', dayNumber: '16' },
    { date: '2024-01-17', day: 'Wed', dayNumber: '17' },
    { date: '2024-01-18', day: 'Thu', dayNumber: '18' },
    { date: '2024-01-19', day: 'Fri', dayNumber: '19' }
  ];

  const handleBooking = () => {
    if (!selectedSession || !selectedDate || !selectedTime) {
      toast({
        title: "Missing Information",
        description: "Please select a session type, date, and time.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Session Booked Successfully!",
      description: `Your ${selectedSession.type} with ${mentor?.name} is confirmed for ${selectedDate} at ${selectedTime}.`
    });
    
    onClose();
    setSelectedSession(null);
    setSelectedDate('');
    setSelectedTime('');
  };

  if (!mentor) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Avatar className="w-12 h-12">
              <AvatarImage src={mentor.avatar} alt={mentor.name} />
              <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div>
              <div className="text-xl font-semibold">Book Session with {mentor.name}</div>
              <div className="text-sm text-gray-600">{mentor.specialization}</div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Session Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <User className="w-5 h-5 mr-2 text-blue-600" />
              Choose Session Type
            </h3>
            <div className="grid gap-3">
              {mentor.sessions.map((session, index) => (
                <Card 
                  key={index}
                  className={`cursor-pointer transition-all ${
                    selectedSession?.type === session.type 
                      ? 'ring-2 ring-blue-500 shadow-lg' 
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedSession(session)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-gray-900">{session.type}</div>
                        <div className="text-sm text-gray-600">{session.description}</div>
                        <div className="text-sm text-gray-500 mt-1 flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {session.duration}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">₹{session.price}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <Calendar className="w-5 h-5 mr-2 text-blue-600" />
              Select Date
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {dates.map((dateObj) => (
                <Button
                  key={dateObj.date}
                  variant={selectedDate === dateObj.date ? "default" : "outline"}
                  className={`h-16 flex flex-col ${
                    selectedDate === dateObj.date 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : ''
                  }`}
                  onClick={() => setSelectedDate(dateObj.date)}
                >
                  <div className="text-xs">{dateObj.day}</div>
                  <div className="text-lg font-bold">{dateObj.dayNumber}</div>
                </Button>
              ))}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center">
              <Clock className="w-5 h-5 mr-2 text-blue-600" />
              Select Time
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {availableSlots.map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? "default" : "outline"}
                  className={selectedTime === time ? 'bg-blue-600 hover:bg-blue-700' : ''}
                  onClick={() => setSelectedTime(time)}
                >
                  {time}
                </Button>
              ))}
            </div>
          </div>

          {/* Booking Summary */}
          {selectedSession && selectedDate && selectedTime && (
            <Card className="bg-blue-50 border-blue-200">
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-3">Booking Summary</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Session:</span>
                    <span className="font-medium">{selectedSession.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">{selectedSession.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-blue-600">₹{selectedSession.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button 
              onClick={handleBooking}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              Book & Pay ₹{selectedSession?.price || 0}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BookingModal;
