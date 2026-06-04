/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceStation {
  id: string;
  name: string;
  phone: string;
  address: string;
  location: string;
  rating: number;
  services: string[];
}

export interface ServiceOffer {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface PricingPlan {
  id: string;
  title: string;
  price: number;
  description: string;
  features: string[];
  image: string;
  popular?: boolean;
}
