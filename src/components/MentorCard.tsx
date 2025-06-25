
import React from 'react';
import { Star, Award, Shield, Clock, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const MentorCard = ({ mentor, onBookSession }) => {
  return (
    <Card className="group bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg overflow-hidden">
      <CardHeader className="pb-4">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <Avatar className="w-16 h-16 ring-4 ring-blue-100">
              <AvatarImage src={mentor.avatar} alt={mentor.name} />
              <AvatarFallback>{mentor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            {mentor.verified && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                <Shield className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className="font-semibold text-gray-900 truncate">{mentor.name}</h3>
              {mentor.topRated && (
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-2 py-1">
                  <Award className="w-3 h-3 mr-1" />
                  Top Rated
                </Badge>
              )}
            </div>
            <p className="text-blue-600 font-medium text-sm mb-1">{mentor.specialization}</p>
            <div className="flex items-center space-x-1 mb-2">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm font-medium text-gray-900">{mentor.rating}</span>
              <span className="text-sm text-gray-500">({mentor.reviews} reviews)</span>
            </div>
          </div>
        </div>
        <p className="text-gray-600 text-sm mt-3 line-clamp-2">{mentor.description}</p>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="space-y-3 mb-4">
          {mentor.sessions.slice(0, 2).map((session, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group-hover:bg-blue-50 transition-colors">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-900 text-sm">{session.type}</div>
                  <div className="text-xs text-gray-500">{session.duration}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-gray-900">₹{session.price}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex space-x-2">
          <Button 
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            onClick={() => onBookSession(mentor)}
          >
            Book Session
          </Button>
          <Button variant="outline" size="icon">
            <MessageCircle className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MentorCard;
