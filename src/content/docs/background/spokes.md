---
title: Spokes
description: What a spoke in a magnetron discharge is, how it changes with power, what is not known about it, and why a 3D simulation is needed.
sidebar:
  order: 0
---

A magnetron sputters a target (the cathode) with ions from a plasma held in front of it by a
magnetic field. Magnets behind the target make a closed tunnel of field lines parallel to its
surface over a ring, the racetrack. The electrons are magnetized and drift around the racetrack
(the E×B drift); the ions are not and fly to the target. HiPIMS (high-power impulse magnetron
sputtering) runs short, high-power pulses, which raise the density by orders of magnitude and
ionize much of the sputtered metal. The parts of the set-up are drawn in the
[anatomy of a magnetron](/background/magnetron/).

## What a spoke is

The plasma over the racetrack is rarely uniform. It organises into **spokes**: regions of strong
ionization and light emission that rotate along the racetrack, typically at 1–15 km/s, about ten
times slower than the electron drift. A spoke is a pattern that moves, not a flow of plasma.

Their number, direction, speed and shape change with the power, the pressure, the magnetic field
and the target material:

- at low power a single spoke rotates *against* the electron drift;
- in HiPIMS several spokes rotate *with* it, and their number falls as the current rises;
- at very high power the plasma turns homogeneous again;
- spokes are diffuse or triangular depending on the target material.

## Why they matter

Spokes carry much of the electron current across the magnetic field: the "anomalous" transport
that sets the discharge voltage and efficiency. They steer energetic ions and help the sputtered
metal ions reach the substrate, so they affect the film. Similar structures appear in Hall
thrusters and Penning discharges.

## What is not known

What forms spokes, and how they move electrons across the field, is not settled. Several
mechanisms have been proposed: drift instabilities, ionization waves, the critical ionization
velocity and double layers. Experiments see the light, the potential at a probe and the current,
but no diagnostic gets inside a spoke, so even the density inside one has not been measured.

## Why 3D

Simulations of spokes have been 2D: one plane, with one direction of the real geometry dropped,
and mostly at the low densities of DC discharges. A spoke extends along the racetrack, across it
and away from the target, and the radial drift seen in experiments has not appeared in 2D models.
SPOKES3D runs fully kinetic 3D particle-in-cell simulations, on GPUs, to see a spoke form and to
measure what it does to the electron transport.
