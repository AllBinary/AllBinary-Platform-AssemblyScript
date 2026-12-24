/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2003 AllBinary 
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
// package org.allbinary.game.layer
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition

@global export class WaypointPathRunnable extends WaypointPathRunnableBase {

    jclassName(): string {
        return "org.allbinary.game.layer.WaypointPathRunnable";
    }
    logUtil: LogUtil | null = null;

    jfields_WaypointPathRunnable(): void {
    this.logUtil = LogUtil.getInstance();
    }
    

    jinit_WaypointPathRunnable_0(): WaypointPathRunnable {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointPathRunnableBase_0();
        this.jfields_WaypointPathRunnable();
        return this;
    }
    

    run(): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(jnn(this.pathFindingLayer).getWaypointRunnableLogHelper()).start(this.pathFindingLayer); if (JThrowable.pending !== null) break;
            let waypointBehavior: WaypointBehaviorBase | null = jnn(this.pathFindingLayer).getWaypointBehavior(); if (JThrowable.pending !== null) break;
            let geographicMapCellPosition: GeographicMapCellPosition | null = jnn(this.pathFindingLayer).getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) break;
            if (geographicMapCellPosition == null) {
                { JThrowable.raise(new JException().jinit_JException_1("Should never be running here")); break; }
            } if (JThrowable.pending !== null) break;
            { const jarg1 = jnn(jnn(jnn(this.targetPathFindingLayer).getWaypointBehavior()).getWaypoint()).getPathsListRunnable(geographicMapCellPosition); if (JThrowable.pending !== null) break; jnn(waypointBehavior).setWaypointPathsList(jarg1); } if (JThrowable.pending !== null) break;
            jnn(jnn(this.pathFindingLayer).getWaypointRunnableLogHelper()).end(this.pathFindingLayer); if (JThrowable.pending !== null) break;
            JThread.sleep((<i64>15) + (this.priorityP * 2)); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            this.setRunning(false); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    isDone(): bool {
        return true;
    }
}

