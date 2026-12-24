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
// import org.allbinary.logic.NullUtil
// import org.allbinary.thread.ARunnable
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.string.CommonStrings
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPosition
// import org.allbinary.media.graphics.geography.pathfinding.MultipassState
// import org.allbinary.media.graphics.geography.pathfinding.PathFindingInfo
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListUtil

@global export class MultipassWaypointPathRunnable extends WaypointPathRunnableBase {

    jclassName(): string {
        return "org.allbinary.game.layer.MultipassWaypointPathRunnable";
    }
    logUtil: LogUtil | null = null;
    basicArrayListUtil: BasicArrayListUtil | null = null;
    multipassState: MultipassState | null = null;
    done: bool = false;
    list: BasicArrayList | null = null;
    pathFindingInfo: Object | null = null;
    FIRST_RUNNABLE: JRunnable | null = null;
    SECOND_RUNNABLE: JRunnable | null = null;
    END_RUNNABLE: JRunnable | null = null;
    ALREADY_ENDED_RUNNABLE: JRunnable | null = null;
    currentPassRunnable: JRunnable | null = null;

    jfields_MultipassWaypointPathRunnable(): void {
    this.logUtil = LogUtil.getInstance();
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    this.multipassState = new MultipassState().jinit_MultipassState_0();
    this.done = false;
    this.list = this.basicArrayListUtil!.getImmutableInstance();
    this.pathFindingInfo = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    this.FIRST_RUNNABLE = new FirstRunnable().jwithOuter_FirstRunnable(this).jinit_FirstRunnable_1(this);
    this.SECOND_RUNNABLE = new SecondRunnable().jwithOuter_SecondRunnable(this).jinit_SecondRunnable_1(this);
    this.END_RUNNABLE = new EndRunnable().jwithOuter_EndRunnable(this).jinit_EndRunnable_1(this);
    this.ALREADY_ENDED_RUNNABLE = new MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1().jinit_MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1_0();
    this.currentPassRunnable = this.FIRST_RUNNABLE;
    }
    

    jinit_MultipassWaypointPathRunnable_0(): MultipassWaypointPathRunnable {
        if (JThrowable.pending !== null) return this;
        super.jinit_WaypointPathRunnableBase_0();
        this.jfields_MultipassWaypointPathRunnable();
        return this;
    }
    

    setRunning(isRunning: bool): void {
        if (JThrowable.pending !== null) return;
        this.runningP = isRunning;
        if (this.runningP) {
            this.reset(); if (JThrowable.pending !== null) return;
            this.done = false;
        } if (JThrowable.pending !== null) return;
    }
    

    run(): void {
        if (JThrowable.pending !== null) return;
        let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
        do {
            jnn(this.currentPassRunnable).run(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            this.setRunning(false); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    reset2(): void {
        if (JThrowable.pending !== null) return;
        this.multipassState!.step = 0;
        this.multipassState!.iteration = 0;
        this.multipassState!.iteration2 = 0;
        { const jt = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT; if (JThrowable.pending !== null) return; this.pathFindingInfo = jt; }; if (JThrowable.pending !== null) return;
    }
    

    finish(): void {
        if (JThrowable.pending !== null) return;
        this.reset2(); if (JThrowable.pending !== null) return;
        this.currentPassRunnable = this.ALREADY_ENDED_RUNNABLE;
        this.done = true;
    }
    

    isDone(): bool {
        return this.done;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        this.reset2(); if (JThrowable.pending !== null) return;
        this.currentPassRunnable = this.FIRST_RUNNABLE;
        this.done = false;
    }
    

    processFirstRunnable(): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(jnn(this.pathFindingLayer).getWaypointRunnableLogHelper()).start(this.pathFindingLayer); if (JThrowable.pending !== null) break;
            this.reset2(); if (JThrowable.pending !== null) break;
            let geographicMapCellPosition: GeographicMapCellPosition | null = jnn(this.pathFindingLayer).getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) break;
            if (geographicMapCellPosition == null) {
                { JThrowable.raise(new JException().jinit_JException_1("Should never be running here")); break; }
            } if (JThrowable.pending !== null) break;
            { const jt = jnn(jnn(jnn(this.targetPathFindingLayer).getWaypointBehavior()).getWaypoint()).getPathFindingInfo(geographicMapCellPosition); if (JThrowable.pending !== null) break; this.pathFindingInfo = jt; }; if (JThrowable.pending !== null) break;
            let localPathFindingInfo: PathFindingInfo | null = changetype<PathFindingInfo | null>(this.pathFindingInfo);
            { const jt = jnn(jnn(jnn(this.targetPathFindingLayer).getWaypointBehavior()).getWaypoint()).getPathsList(geographicMapCellPosition, localPathFindingInfo, this.multipassState); if (JThrowable.pending !== null) break; this.list = jt; }; if (JThrowable.pending !== null) break;
            if (this.list != jnn(this.basicArrayListUtil).getImmutableInstance()) { if (JThrowable.pending !== null) break;
                jnn(this.END_RUNNABLE).run(); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                this.currentPassRunnable = this.SECOND_RUNNABLE;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            this.setRunning(false); if (JThrowable.pending !== null) return;
            this.finish(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processSecondRunnable(): void {
        if (JThrowable.pending !== null) return;
        do {
            let geographicMapCellPosition: GeographicMapCellPosition | null = jnn(this.pathFindingLayer).getCurrentGeographicMapCellPosition(); if (JThrowable.pending !== null) break;
            let localPathFindingInfo: PathFindingInfo | null = changetype<PathFindingInfo | null>(this.pathFindingInfo);
            { const jt = jnn(jnn(jnn(this.targetPathFindingLayer).getWaypointBehavior()).getWaypoint()).getPathsList(geographicMapCellPosition, localPathFindingInfo, this.multipassState); if (JThrowable.pending !== null) break; this.list = jt; }; if (JThrowable.pending !== null) break;
            if (this.list != jnn(this.basicArrayListUtil).getImmutableInstance()) { if (JThrowable.pending !== null) break;
                jnn(this.END_RUNNABLE).run(); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            this.setRunning(false); if (JThrowable.pending !== null) return;
            this.finish(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    processEndRunnable(): void {
        if (JThrowable.pending !== null) return;
        do {
            let waypointBehavior: WaypointBehaviorBase | null = jnn(this.pathFindingLayer).getWaypointBehavior(); if (JThrowable.pending !== null) break;
            jnn(waypointBehavior).setWaypointPathsList(this.list); if (JThrowable.pending !== null) break;
            jnn(jnn(this.pathFindingLayer).getWaypointRunnableLogHelper()).end(this.pathFindingLayer); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, commonStrings!.RUN, e); if (JThrowable.pending !== null) return;
            this.setRunning(false); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.finish(); if (JThrowable.pending !== null) return;
    }
}

@global export class FirstRunnable extends ARunnable {

    jclassName(): string {
        return "org.allbinary.game.layer.FirstRunnable";
    }
    jouter_FirstRunnable: MultipassWaypointPathRunnable | null = null;
    jwithOuter_FirstRunnable(outer: MultipassWaypointPathRunnable | null): FirstRunnable {
        this.jouter_FirstRunnable = outer;
        return this;
    }
    multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null = null;

    jfields_FirstRunnable(): void {
        
    }
        

        jinit_FirstRunnable_1(multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null): FirstRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_FirstRunnable();
            this.multipassWaypointPathRunnable = multipassWaypointPathRunnable;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            this.multipassWaypointPathRunnable!.processFirstRunnable(); if (JThrowable.pending !== null) return;
        }
}

//    private boolean first = true;
@global export class SecondRunnable extends ARunnable {

    jclassName(): string {
        return "org.allbinary.game.layer.SecondRunnable";
    }
    jouter_SecondRunnable: MultipassWaypointPathRunnable | null = null;
    jwithOuter_SecondRunnable(outer: MultipassWaypointPathRunnable | null): SecondRunnable {
        this.jouter_SecondRunnable = outer;
        return this;
    }
    multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null = null;

    jfields_SecondRunnable(): void {
        
    }
        

        jinit_SecondRunnable_1(multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null): SecondRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_SecondRunnable();
            this.multipassWaypointPathRunnable = multipassWaypointPathRunnable;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            this.multipassWaypointPathRunnable!.processSecondRunnable(); if (JThrowable.pending !== null) return;
        }
}

@global export class EndRunnable extends ARunnable {

    jclassName(): string {
        return "org.allbinary.game.layer.EndRunnable";
    }
    jouter_EndRunnable: MultipassWaypointPathRunnable | null = null;
    jwithOuter_EndRunnable(outer: MultipassWaypointPathRunnable | null): EndRunnable {
        this.jouter_EndRunnable = outer;
        return this;
    }
    multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null = null;

    jfields_EndRunnable(): void {
        
    }
        

        jinit_EndRunnable_1(multipassWaypointPathRunnable: MultipassWaypointPathRunnable | null): EndRunnable {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            this.jfields_EndRunnable();
            this.multipassWaypointPathRunnable = multipassWaypointPathRunnable;
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            this.multipassWaypointPathRunnable!.processEndRunnable(); if (JThrowable.pending !== null) return;
        }
}

@global export class MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1 extends ARunnable {

    jclassName(): string {
        return "org.allbinary.game.layer.MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1";
    }
        

        jinit_MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1_0(): MultipassWaypointPathRunnable_Anon_ALREADY_ENDED_RUNNABLE_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_ARunnable_0();
            return this;
        }
        

        run(): void {
            if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return; }
        }
}

