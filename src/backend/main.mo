import Map "mo:core/Map";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Nat "mo:core/Nat";

actor {
  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Nat.compare(inquiry1.id, inquiry2.id);
    };
  };

  type BudgetRange = {
    min : Nat;
    max : Nat;
  };

  type EventType = {
    #wedding;
    #groupTour;
    #corporate;
    #other;
  };

  type Inquiry = {
    id : Nat;
    timestamp : Int;
    name : Text;
    city : Text;
    budget : BudgetRange;
    eventType : EventType;
    phoneNumber : Text;
    email : Text;
    message : Text;
  };

  let inquiries = Map.empty<Nat, Inquiry>();

  var nextInquiryId = 1;

  let newsletterEmails = Map.empty<Text, ()>();

  public query ({ caller }) func getTotalInquiries() : async Nat {
    inquiries.size();
  };

  public shared ({ caller }) func submitInquiry(name : Text, city : Text, budget : BudgetRange, eventType : EventType, phoneNumber : Text, email : Text, message : Text) : async Nat {
    let id = nextInquiryId;
    let inquiry : Inquiry = {
      id;
      timestamp = Time.now();
      name;
      city;
      budget;
      eventType;
      phoneNumber;
      email;
      message;
    };
    inquiries.add(id, inquiry);
    nextInquiryId += 1;
    id;
  };

  public shared ({ caller }) func subscribeToNewsletter(email : Text) : async () {
    if (newsletterEmails.containsKey(email)) {
      Runtime.trap("Email already subscribed.");
    };
    newsletterEmails.add(email, ());
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    inquiries.values().toArray().sort();
  };
};
