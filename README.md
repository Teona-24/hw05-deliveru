
# Homework 05 - Delivery Calculator

## Program description

This program calculates the delivery fee based on the order total, delivery distance, and membership status.

## Delivery rules

- Delivery is free for members.
- Delivery is free for orders of 50 GEL or more.
- Otherwise, delivery costs 3 GEL + 0.5 GEL per kilometer.

## Test results

| Test | Order total | Distance | Member | Result |
|---|---:|---:|:---:|---|
| Member | 42 GEL | 6 km | Yes | Free delivery |
| Large order | 60 GEL | 6 km | No | Free delivery |
| Small order, far away | 20 GEL | 10 km | No | 8 GEL delivery fee |

## Program output

`Order total: 42 GEL. Distance: 6 km. Your delivery fee is 6 GEL.`

## Error and solution

I encountered a ReferenceError because I wrote `distanceKms` instead of `distanceKm`.

I removed the extra letter `s` and the program worked correctly.
