import { MapPin, Star, Download, Filter, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

const trips = [
  {
    id: "1",
    type: "keke",
    from: "Ganaja Junction",
    to: "Nataco Junction",
    date: "Apr 28, 2026",
    time: "2:30 PM",
    fare: 350,
    driver: "Musa Ibrahim",
    rating: 5,
    status: "completed",
  },
  {
    id: "2",
    type: "cab",
    from: "GTBank Roundabout",
    to: "Lokongoma",
    date: "Apr 27, 2026",
    time: "5:45 PM",
    fare: 500,
    driver: "Fatima Abdullahi",
    rating: 5,
    status: "completed",
  },
  {
    id: "3",
    type: "bike",
    from: "Felele",
    to: "Crusher Junction",
    date: "Apr 26, 2026",
    time: "9:15 AM",
    fare: 250,
    driver: "Ojo Emmanuel",
    rating: 4,
    status: "completed",
  },
  {
    id: "4",
    type: "shared",
    from: "Kogi State University",
    to: "Anyigba Town",
    date: "Apr 25, 2026",
    time: "6:00 PM",
    fare: 200,
    driver: "Ahmed Suleiman",
    rating: 5,
    status: "completed",
  },
  {
    id: "5",
    type: "intercity",
    from: "Lokoja",
    to: "Abuja",
    date: "Apr 20, 2026",
    time: "7:00 AM",
    fare: 4500,
    driver: "Ibrahim Yakubu",
    rating: 5,
    status: "completed",
  },
];

export function TripsHistory() {
  return (
    <div className="size-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900">My Trips</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        {/* Trip Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-3 bg-blue-50 border-blue-200">
            <p className="text-2xl font-bold text-blue-600">24</p>
            <p className="text-xs text-gray-600">Total Trips</p>
          </Card>
          <Card className="p-3 bg-green-50 border-green-200">
            <p className="text-2xl font-bold text-green-600">₦8.2k</p>
            <p className="text-xs text-gray-600">Total Spent</p>
          </Card>
          <Card className="p-3 bg-yellow-50 border-yellow-200">
            <p className="text-2xl font-bold text-yellow-600">4.9</p>
            <p className="text-xs text-gray-600">Avg Rating</p>
          </Card>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 px-4">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="all" className="flex-1 overflow-auto p-4 space-y-3 mt-0">
          {trips.map((trip) => (
            <Card key={trip.id} className="p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {trip.type}
                    </Badge>
                    <Badge className="bg-green-50 text-green-700 border-green-200 text-xs">
                      {trip.status}
                    </Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <p className="text-sm font-semibold text-gray-900">{trip.from}</p>
                    </div>
                    <div className="border-l-2 border-gray-200 ml-1 h-3" />
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full" />
                      <p className="text-sm font-semibold text-gray-900">{trip.to}</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-blue-600">₦{trip.fare}</p>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(trip.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Calendar className="w-3 h-3" />
                  <span>{trip.date} • {trip.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" className="h-8 text-xs">
                    View Receipt
                  </Button>
                  <Button variant="outline" size="sm" className="h-8 text-xs">
                    <Download className="w-3 h-3 mr-1" />
                    Download
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="flex-1 overflow-auto p-4">
          <p className="text-center text-gray-500 py-8">Same as All for now</p>
        </TabsContent>

        <TabsContent value="cancelled" className="flex-1 overflow-auto p-4">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-600">No cancelled trips</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
