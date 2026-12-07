"use client";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";
export function ReservationForm() {
 const [status,setStatus]=useState(""); const [busy,setBusy]=useState(false);
 async function submit(event:FormEvent<HTMLFormElement>) {
  event.preventDefault();
  if(!supabase){setStatus("Connexion indisponible. Réessayez plus tard ou appelez-nous.");return;}
  const form=new FormData(event.currentTarget);
  const date=String(form.get("date")); const time=String(form.get("time"));
  const payload={customer_name:String(form.get("name")||"").trim(),phone:String(form.get("phone")||"").trim(),guests:Number(form.get("party_size")),reservation_date:new Date(date+"T"+time+":00").toISOString(),message:String(form.get("notes")||"").trim()||null};
  setBusy(true);setStatus("");const {error}=await supabase.from("reservations").insert(payload);setBusy(false);
  if(error){setStatus("La demande n’a pas pu être envoyée. Appelez-nous au +237 699 44 64 19.");return;}
  setStatus("Votre demande est envoyée. Notre équipe vous contactera pour confirmer la réservation.");event.currentTarget.reset();
 }
 return <form className="reservation-form" onSubmit={submit}>
  <label>Nom complet<input name="name" minLength={2} maxLength={100} required /></label>
  <label>Téléphone<input name="phone" type="tel" minLength={6} maxLength={30} required /></label>
  <div className="form-grid"><label>Personnes<select name="party_size" defaultValue="2">{[1,2,3,4,5,6,7,8,9,10,12,15,20].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
  <label>Date<input name="date" type="date" min={new Date().toISOString().slice(0,10)} required /></label>
  <label>Heure<input name="time" type="time" required /></label></div>
  <label>Précisions (facultatif)<textarea name="notes" maxLength={1000} rows={3}/></label>
  <button className="btn btn-primary" type="submit" disabled={busy}>{busy?"Envoi…":"Envoyer la demande"}</button><p className="form-status" role="status" aria-live="polite">{status}</p>
 </form>;
}
