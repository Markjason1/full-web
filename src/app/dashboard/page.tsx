'use client';

import { getToken } from '@/lib/auth';
import { jwtDecode } from 'jwt-decode';
import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';

interface JwtPayload {
  sub: number;
  username: string;
  role: string;
  exp: number;
  iat: number;
}

const coffeeMenu = [
  { item: 'Espresso', price: 'PHP 120.00', desc: 'A rich and intense shot of pure coffee.' },
  { item: 'Latte', price: 'PHP 160.00', desc: 'Espresso with steamed milk and foam.' },
  { item: 'Cappuccino', price: 'PHP 170.00', desc: 'Espresso, steamed milk, and milk foam.' },
  { item: 'Cold Brew', price: 'PHP 180.00', desc: 'Slow-steeped coffee concentrate over ice.' },
  { item: 'Matcha Latte', price: 'PHP 190.00', desc: 'Premium matcha with creamy milk.' },
];

export default function DashboardPage() {
  const token = getToken();
  const [username, setUsername] = useState('Guest');

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<JwtPayload>(token);
        if (decoded.username) setUsername(decoded.username);
      } catch {}
    }
  }, [token]);

  return (
    <Card className="w-full max-w-4xl mx-auto p-8 rounded-lg bg-[#fdfcf8] shadow-xl shadow-[#4a2c16]/70 text-[#3b2a1c]">
      <CardContent>
        <h1 className="text-4xl font-extrabold mb-2 text-center">Welcome Back, {username}!</h1>
        <p className="text-xl mb-6 text-center text-[#a5815a]">Your Daily Dose of Caffeine Awaits.</p>

        <hr className="mb-8 border-[#a5815a]/50" />

        <h2 className="text-3xl font-bold mb-4">Our Signature Menu ☕</h2>

        <div className="border border-[#a5815a]/50 rounded-lg overflow-hidden">
          <Table>
            <TableHeader className="bg-[#a5815a]">
              <TableRow>
                <TableHead className="w-[150px] text-[#fdfcf8] font-bold text-lg">Drink</TableHead>
                <TableHead className="text-[#fdfcf8] font-bold text-lg">Description</TableHead>
                <TableHead className="w-[100px] text-right text-[#fdfcf8] font-bold text-lg">Price</TableHead>
                <TableHead className="w-[100px] text-center text-[#fdfcf8] font-bold text-lg">Action</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {coffeeMenu.map((coffee, index) => (
                <TableRow key={index} className="hover:bg-[#fdfcf8]/80">
                  <TableCell className="font-semibold text-lg">{coffee.item}</TableCell>
                  <TableCell className="text-[#a5815a]">{coffee.desc}</TableCell>
                  <TableCell className="text-right font-bold">{coffee.price}</TableCell>

                  <TableCell className="text-center">
                    <Button className="bg-[#3b2a1c] hover:bg-[#4a2c16] text-[#fdfcf8] px-4 py-2">
                      Buy
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <p className="text-sm mt-8 text-center"></p>
      </CardContent>
    </Card>
  );
}
