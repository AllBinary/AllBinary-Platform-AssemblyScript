/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.layer.unit
// import org.allbinary.string.CommonLabels

@global export class UnitWaypointStrings extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.UnitWaypointStrings";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (UnitWaypointStrings.jclinitDone) return;
        const jsaved = JThrowable.take(); UnitWaypointStrings.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        UnitWaypointStrings.jclinitDone = true;
        UnitWaypointStrings.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: UnitWaypointStrings | null = null;
    static get instance(): UnitWaypointStrings | null {
        UnitWaypointStrings.jclinit();
        return UnitWaypointStrings.jv_instance;
    }
    static set instance(value: UnitWaypointStrings | null) {
        UnitWaypointStrings.jclinit();
        UnitWaypointStrings.jv_instance = value;
    }
    static jclinit_instance(): void {
        UnitWaypointStrings.jv_instance = new UnitWaypointStrings().jinit_UnitWaypointStrings_0();
    }
    PATHING: string | null = null;
    WANDERING: string | null = null;
    THINKING: string | null = null;
    THINKING_ABOUT_TARGET: string | null = null;
    TARGET: string | null = null;
    KILL: string | null = null;
    STOP: string | null = null;
    WAYPOINT_DESTROYED_SHORT: string | null = null;
    WAYPOINT_DESTROYED: string | null = null;
    ALL_VISITED_SHORT: string | null = null;
    ALL_VISITED: string | null = null;
    ALREADY_THERE_SHORT: string | null = null;
    ALREADY_THERE: string | null = null;
    NEXT_PATH_NODE: string | null = null;
    _ALL_VISITED_SHORT: string | null = null;
    _ALREADY_THERE_SHORT: string | null = null;
    VISITED_MOST_OF_THE_PATH: string | null = null;
    RETURNING_AS_WAYPOINT_PATH_LIST: string | null = null;

    jfields_UnitWaypointStrings(): void {
    this.PATHING = "Pathing";
    this.WANDERING = "Order?";
    this.THINKING = "Thinking";
    this.THINKING_ABOUT_TARGET = "Hmmm";
    this.TARGET = "Target";
    this.KILL = "Kill!";
    this.STOP = "Stop";
    this.WAYPOINT_DESTROYED_SHORT = "Uh Oh";
    this.WAYPOINT_DESTROYED = "Waypoint Destroyed";
    this.ALL_VISITED_SHORT = "Arrived";
    this.ALL_VISITED = "All Visited";
    this.ALREADY_THERE_SHORT = "Again?";
    this.ALREADY_THERE = "Already There";
    this.NEXT_PATH_NODE = jstr(jnp<CommonLabels | null>(CommonLabels.getInstance()).NEXT) + jstr(" Path Node");
    this._ALL_VISITED_SHORT = " Arrived";
    this._ALREADY_THERE_SHORT = " Again?";
    this.VISITED_MOST_OF_THE_PATH = " visited most of the path";
    this.RETURNING_AS_WAYPOINT_PATH_LIST = " returning as waypointPathsList was runningWaypointPathList";
    }

    jinit_UnitWaypointStrings_0(): UnitWaypointStrings {
        super.jinit_JObject_0();
        this.jfields_UnitWaypointStrings();
        return this;
    }
    

    static getInstance(): UnitWaypointStrings | null {
        return UnitWaypointStrings.instance;
    }
}

