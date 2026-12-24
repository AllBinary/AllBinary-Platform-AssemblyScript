/*
 * 
 * To change this license header, choose License Headers in Project Properties. 
 * To change this template file, choose Tools | Templates 
 * and open the template in the editor.  
 */
// Generated Code Do Not Modify
// package org.allbinary.game.multiplayer.layer
// import org.allbinary.logic.string.StringUtil

@global export class RemoteInfo extends JObject {

    jclassName(): string {
        return "org.allbinary.game.multiplayer.layer.RemoteInfo";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RemoteInfo.jclinitDone) return;
        const jsaved = JThrowable.take(); RemoteInfo.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RemoteInfo.jclinitDone = true;
        RemoteInfo.jclinit_REMOTE_INFO(); if (JThrowable.pending !== null) return;
    }
    static readonly NEW_PLAYER_ID: i32 = 0;
    @lazy static jv_REMOTE_INFO: RemoteInfo | null = null;
    static get REMOTE_INFO(): RemoteInfo | null {
        RemoteInfo.jclinit();
        return RemoteInfo.jv_REMOTE_INFO;
    }
    static set REMOTE_INFO(value: RemoteInfo | null) {
        RemoteInfo.jclinit();
        RemoteInfo.jv_REMOTE_INFO = value;
    }
    static jclinit_REMOTE_INFO(): void {
        RemoteInfo.jv_REMOTE_INFO = new RemoteInfo().jinit_RemoteInfo_4(jnp<StringUtil | null>(StringUtil.getInstance()).EMPTY_STRING, -1, -1, RemoteInfo.NEW_PLAYER_ID);
    }
    

    jinit_RemoteInfo_4(username: string | null, actorSessionId: i32, playerInputId: i32, id: i32): RemoteInfo {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
}

