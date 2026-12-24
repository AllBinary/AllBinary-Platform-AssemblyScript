/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.waypoint
// import org.allbinary.game.layer.resources.BasicGameResources
// import org.allbinary.game.layer.resources.GameGraphicsResourceUtil
// import org.allbinary.logic.string.StringUtil

@global export class FlagGameResources extends BasicGameResources {

    jclassName(): string {
        return "org.allbinary.game.layer.waypoint.FlagGameResources";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (FlagGameResources.jclinitDone) return;
        const jsaved = JThrowable.take(); FlagGameResources.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        FlagGameResources.jclinitDone = true;
        FlagGameResources.jclinit_ICON_BUILD(); if (JThrowable.pending !== null) return;
    }
    @lazy static readonly ICON: string | null = "_icon";
    @lazy static readonly BUILD: string | null = "_build";
    @lazy static readonly DESTROY: string | null = "_destroy";
    @lazy static jv_ICON_BUILD: string | null = null;
    static get ICON_BUILD(): string | null {
        FlagGameResources.jclinit();
        return FlagGameResources.jv_ICON_BUILD;
    }
    static set ICON_BUILD(value: string | null) {
        FlagGameResources.jclinit();
        FlagGameResources.jv_ICON_BUILD = value;
    }
    static jclinit_ICON_BUILD(): void {
        FlagGameResources.jv_ICON_BUILD = jstr("_icon") + jstr(FlagGameResources.BUILD);
    }
    NAME: string | null = null;
    RESOURCE_ICON_ANIMATION: string | null = null;
    RESOURCE_ICON_BUILD: string | null = null;
    RESOURCE_ICON: string | null = null;
    ICON_SIZE: string | null = null;

    jfields_FlagGameResources(): void {
    this.NAME = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.RESOURCE_ICON_ANIMATION = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.RESOURCE_ICON_BUILD = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.RESOURCE_ICON = jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING;
    this.ICON_SIZE = "_64_by_64.png";
    }
    

    jinit_FlagGameResources_0(): FlagGameResources {
        if (JThrowable.pending !== null) return this;
        super.jinit_BasicGameResources_0();
        this.jfields_FlagGameResources();
        return this;
    }
    

    append(ROOT: string | null, sizeString: string | null): void {
        if (JThrowable.pending !== null) return;
        super.append(ROOT, sizeString); if (JThrowable.pending !== null) return;
        let string: string | null = jnp<GameGraphicsResourceUtil | null>(GameGraphicsResourceUtil.getInstance()).getName(); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.delete_(0, BasicGameResources.stringBuffer!.length()); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(ROOT); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(FlagGameResources.DESTROY); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(string); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(sizeString); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(BasicGameResources.stringBuffer); if (JThrowable.pending !== null) return; this.RESOURCE_DESTROY = jt; }; if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.delete_(0, BasicGameResources.stringBuffer!.length()); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(FlagGameResources.ICON); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(ROOT); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(BasicGameResources.stringBuffer); if (JThrowable.pending !== null) return; this.RESOURCE_ICON_ANIMATION = jt; }; if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.delete_(0, BasicGameResources.stringBuffer!.length()); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(ROOT); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(FlagGameResources.ICON); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(string); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(this.ICON_SIZE); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(BasicGameResources.stringBuffer); if (JThrowable.pending !== null) return; this.RESOURCE_ICON = jt; }; if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.delete_(0, BasicGameResources.stringBuffer!.length()); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(ROOT); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(FlagGameResources.ICON_BUILD); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(string); if (JThrowable.pending !== null) return;
        BasicGameResources.stringBuffer!.append(this.ICON_SIZE); if (JThrowable.pending !== null) return;
        { const jt = JObject.jtoString(BasicGameResources.stringBuffer); if (JThrowable.pending !== null) return; this.RESOURCE_ICON_BUILD = jt; }; if (JThrowable.pending !== null) return;
    }
}

