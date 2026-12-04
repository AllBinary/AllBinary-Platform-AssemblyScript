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
// package org.allbinary.media.graphics.geography.map.topview
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.graphics.geography.map.GeographicMapCellType
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackGeographicMapCellType
// import org.allbinary.string.CommonSeps
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListS

@global export class BasicTopViewGeographicMapCellType extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.topview.BasicTopViewGeographicMapCellType";
    }
    logUtil: LogUtil | null = null;
    name: string | null = null;
    cost: i32 = 0;
    types: StaticArray<i32> | null = null;

    jfields_BasicTopViewGeographicMapCellType(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    
    }
    

    static createType(name: string | null, type: i32, cost: i32): BasicTopViewGeographicMapCellType | null {
        let types: BasicArrayList | null = new BasicArrayListS().jinit_BasicArrayListS_1(1); if (JThrowable.pending !== null) return null;
        types!.add(jbox(type)); if (JThrowable.pending !== null) return null;
        return new BasicTopViewGeographicMapCellType().jinit_BasicTopViewGeographicMapCellType_3(name, types, cost);
    }
    

    jinit_BasicTopViewGeographicMapCellType_3(name: string | null, types: BasicArrayList | null, cost: i32): BasicTopViewGeographicMapCellType {
        super.jinit_JObject_0();
        this.jfields_BasicTopViewGeographicMapCellType();
        let size: i32 = types!.size(); if (JThrowable.pending !== null) return this;
        let typeArray: StaticArray<i32> | null = new StaticArray<i32>(size);
        let typeAsInteger: JInteger | null = null;
        let type: i32 = 0;
        for (let index: i32 = 0; index < size; index++) {
            typeAsInteger = (changetype<JInteger | null>(types!.get(index))); if (JThrowable.pending !== null) return this;
            type = typeAsInteger!.intValue(); if (JThrowable.pending !== null) return this;
            if (GeographicMapCellTypeFactory.getInstance()!.getGeographicMapCellTypeArray()![type] == null) {
                new RaceTrackGeographicMapCellType().jinit_RaceTrackGeographicMapCellType_4(name, type, cost, 0); if (JThrowable.pending !== null) return this;
            } else {
            } if (JThrowable.pending !== null) return this;
            typeArray![index] = type;
        } if (JThrowable.pending !== null) return this;
        this.name = name;
        this.cost = cost;
        this.types = typeArray;
        return this;
    }
    

    isType(type: GeographicMapCellType | null): bool {
        return this.hasType(type!.getType());
    }
    

    hasType(type: i32): bool {
        let size: i32 = this.types!.length;
        for (let index: i32 = 0; index < size; index++) {
            if (this.types![index] == type) {
                return true;
            }
        }
        return false;
    }
    

    getTypes(): StaticArray<i32> | null {
        return this.types;
    }
    

    toString(): string | null {
        let stringMaker: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) return null;
        let size: i32 = this.types!.length;
        for (let index: i32 = 0; index < size; index++) {
            stringMaker!.appendint(this.types![index])!.append(CommonSeps.getInstance()!.COMMA); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return JObject.jtoString(stringMaker);
    }
}

