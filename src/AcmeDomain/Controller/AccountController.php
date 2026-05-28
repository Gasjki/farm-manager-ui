<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class AccountController extends AbstractController
{
    #[Route('/account', name: 'account', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/account/index.html.twig');
    }
}

