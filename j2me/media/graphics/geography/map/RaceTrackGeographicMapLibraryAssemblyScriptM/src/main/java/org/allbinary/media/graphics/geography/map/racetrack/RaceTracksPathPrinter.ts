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
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.util.BasicArrayList
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.string.CommonLabels

@global export class RaceTracksPathPrinter extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.RaceTracksPathPrinter";
    }

    jinit_RaceTracksPathPrinter_0(): RaceTracksPathPrinter {
        super.jinit_JObject_0();
        return this;
    }
    

    printPath(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            let anyType: Object | null = list!.get(index); if (JThrowable.pending !== null) return;
            PreLogUtil.put(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append("pathList.add(cellPositionFactory.getInstance")).append(JObject.jtoString(anyType))).append(");")), this, "printPath"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    printPaths(list: BasicArrayList | null): void {
        if (JThrowable.pending !== null) return;
        let size: i32 = list!.size(); if (JThrowable.pending !== null) return;
        for (let index: i32 = 0; index < size; index++) {
            JSystem.println(jstr(JObject.jtoString(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(" Path ")).appendint(index)).append(jnp<CommonLabels | null>(CommonLabels.getInstance()).COLON_SEP)))); if (JThrowable.pending !== null) return;
            this.printPath(changetype<BasicArrayList | null>(list!.get(index))); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

