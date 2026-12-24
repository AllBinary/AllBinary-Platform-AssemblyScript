/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
 * 
 * By agreeing to this license you and any business entity you represent are
 * legally bound to the AllBinary Open License Version 1 legal agreement.
 * 
 * You may obtain the AllBinary Open License Version 1 legal agreement from
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository.
 * 
 * Created By: Travis Berthelot
 *  
 */
// Generated Code Do Not Modify
// package org.allbinary.media.graphics.geography.map.racetrack

@global export class FinalPositionRaceTrackFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.FinalPositionRaceTrackFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FinalPositionRaceTrackFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); FinalPositionRaceTrackFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FinalPositionRaceTrackFactory.jclinitDone = true;
        FinalPositionRaceTrackFactory.jclinit_index(); if (JThrowable.pending !== null) return;
    }
    static readonly FIRST_POSITION: i32 = 1;
    @lazy static jv_index: i32 = 0;
    static get index(): i32 {
        FinalPositionRaceTrackFactory.jclinit();
        return FinalPositionRaceTrackFactory.jv_index;
    }
    static set index(value: i32) {
        FinalPositionRaceTrackFactory.jclinit();
        FinalPositionRaceTrackFactory.jv_index = value;
    }
    static jclinit_index(): void {
        FinalPositionRaceTrackFactory.jv_index = FinalPositionRaceTrackFactory.FIRST_POSITION;
    }
    

    jinit_FinalPositionRaceTrackFactory_0(): FinalPositionRaceTrackFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): i32 {
        if (JThrowable.pending !== null) return 0;
        return FinalPositionRaceTrackFactory.index++;
    }
    

    static reset(): void {
        if (JThrowable.pending !== null) return;
        FinalPositionRaceTrackFactory.index = FinalPositionRaceTrackFactory.FIRST_POSITION;
    }
}

