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
    static readonly FIRST_POSITION: i32 = 1;
    @lazy static jv_index: i32 = 0;
    @lazy static js_index: bool = false;
    static get index(): i32 {
        if (!FinalPositionRaceTrackFactory.js_index) {
            FinalPositionRaceTrackFactory.js_index = true;
            FinalPositionRaceTrackFactory.jv_index = FinalPositionRaceTrackFactory.FIRST_POSITION;
        }
        return FinalPositionRaceTrackFactory.jv_index;
    }
    static set index(value: i32) {
        FinalPositionRaceTrackFactory.js_index = true;
        FinalPositionRaceTrackFactory.jv_index = value;
    }
    

    jinit_FinalPositionRaceTrackFactory_0(): FinalPositionRaceTrackFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): i32 {
        return FinalPositionRaceTrackFactory.index++;
    }
    

    static reset(): void {
        FinalPositionRaceTrackFactory.index = FinalPositionRaceTrackFactory.FIRST_POSITION;
    }
}

