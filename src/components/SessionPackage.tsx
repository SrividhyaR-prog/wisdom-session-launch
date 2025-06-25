
import React from 'react';
import { Clock, Users, Star, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const SessionPackage = ({ session, onBook }) => {
  const getSessionIcon = (type) => {
    switch(type.toLowerCase()) {
      case 'mini call':
        return Clock;
      case '1:1 discussion':
        return Users;
      case 'mentorship package':
        return Star;
      default:
        return Calendar;
    }
  };

  const SessionIcon = getSessionIcon(session.type);

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-200">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <SessionIcon className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">{session.type}</CardTitle>
              <p className="text-sm text-gray-600">{session.duration}</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-gray-900">₹{session.price}</div>
            {session.originalPrice && (
              <div className="text-sm text-gray-500 line-through">₹{session.originalPrice}</div>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{session.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            {session.popular && (
              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
                Popular
              </Badge>
            )}
            {session.bestValue && (
              <Badge className="bg-gradient-to-r from-green-400 to-green-600 text-white">
                Best Value
              </Badge>
            )}
          </div>
          
          <Button 
            onClick={() => onBook(session)}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default SessionPackage;
