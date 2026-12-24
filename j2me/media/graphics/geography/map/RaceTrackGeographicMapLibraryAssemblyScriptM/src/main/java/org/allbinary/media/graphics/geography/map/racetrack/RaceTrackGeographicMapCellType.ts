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
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType

@global export class RaceTrackGeographicMapCellType extends GeographicMapCellType {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType";
    }
    name: string | null = null;
    travelCost: i32 = 0;

    jfields_RaceTrackGeographicMapCellType(): void {
    
    
    }
    

    jinit_RaceTrackGeographicMapCellType_4(name: string | null, type: i32, travelCost: i32, reset: i32): RaceTrackGeographicMapCellType {
        if (JThrowable.pending !== null) return this;
        super.jinit_GeographicMapCellType_2(type, reset);
        this.jfields_RaceTrackGeographicMapCellType();
        this.name = name;
        this.travelCost = travelCost;
        return this;
    }
    

    getTravelCost(): i32 {
        return this.travelCost;
    }
}

